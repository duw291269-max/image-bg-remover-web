import { NextRequest, NextResponse } from 'next/server'
import { spawn } from 'child_process'
import path from 'path'
import fs from 'fs'
import os from 'os'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('image') as File
    
    if (!file) {
      return NextResponse.json({ error: '没有上传文件' }, { status: 400 })
    }

    // 创建临时目录
    const tmpDir = os.tmpdir()
    const timestamp = Date.now()
    const inputPath = path.join(tmpDir, `input-${timestamp}.png`)
    const outputPath = path.join(tmpDir, `output-${timestamp}.png`)

    // 保存上传的文件
    const buffer = Buffer.from(await file.arrayBuffer())
    await fs.promises.writeFile(inputPath, buffer)

    // 调用 Python 脚本处理
    const scriptPath = path.join(process.cwd(), '..', 'image-background-remover', 'remove_bg.py')
    
    await new Promise<void>((resolve, reject) => {
      const python = spawn('python3', [scriptPath, '--input', inputPath, '--output', outputPath])
      
      let stderr = ''
      python.stderr.on('data', (data) => {
        stderr += data.toString()
      })
      
      python.on('close', (code) => {
        if (code === 0) {
          resolve()
        } else {
          reject(new Error(`Python script failed: ${stderr}`))
        }
      })
      
      python.on('error', (err) => {
        reject(err)
      })
    })

    // 读取处理后的文件
    const processedBuffer = await fs.promises.readFile(outputPath)

    // 清理临时文件
    await fs.promises.unlink(inputPath).catch(() => {})
    await fs.promises.unlink(outputPath).catch(() => {})

    // 返回处理后的图片
    return new NextResponse(processedBuffer, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': 'attachment; filename="background-removed.png"',
      },
    })
  } catch (error) {
    console.error('处理失败:', error)
    return NextResponse.json(
      { error: '图片处理失败，请确保已安装 rembg 库' },
      { status: 500 }
    )
  }
}
