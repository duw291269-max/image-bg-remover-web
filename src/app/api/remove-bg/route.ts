import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('image') as File

    if (!file) {
      return NextResponse.json({ error: '没有上传文件' }, { status: 400 })
    }

    // 检查 API Key
    const apiKey = process.env.REMOVE_BG_API_KEY
    if (!apiKey) {
      console.error('REMOVE_BG_API_KEY 环境变量未设置')
      return NextResponse.json(
        { error: '服务配置错误：API Key 未设置' },
        { status: 500 }
      )
    }

    // 调用 remove.bg API
    const removeBgFormData = new FormData()
    removeBgFormData.append('image_file', file)
    removeBgFormData.append('size', 'auto')

    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-Api-Key': apiKey,
      },
      body: removeBgFormData,
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('remove.bg API 错误:', errorText)

      if (response.status === 401) {
        return NextResponse.json(
          { error: 'API Key 无效，请检查环境变量配置' },
          { status: 500 }
        )
      }

      if (response.status === 402) {
        return NextResponse.json(
          { error: 'API 免费额度已用完，请购买更多额度或更换 API Key' },
          { status: 429 }
        )
      }

      return NextResponse.json(
        { error: `图片处理失败: ${errorText}` },
        { status: response.status }
      )
    }

    // 获取处理后的图片
    const imageBuffer = await response.arrayBuffer()

    // 返回处理后的图片
    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': 'attachment; filename="background-removed.png"',
      },
    })
  } catch (error) {
    console.error('处理失败:', error)
    return NextResponse.json(
      { error: '图片处理失败，请重试' },
      { status: 500 }
    )
  }
}
