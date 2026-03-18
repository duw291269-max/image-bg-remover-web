'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'

export default function Home() {
  const [originalImage, setOriginalImage] = useState<string | null>(null)
  const [processedImage, setProcessedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  // 处理文件上传
  const handleFileUpload = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('请上传图片文件！')
      return
    }

    // 显示原始图片预览
    const reader = new FileReader()
    reader.onload = (e) => {
      setOriginalImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // 上传到服务器处理
    setIsProcessing(true)
    setProcessedImage(null)

    try {
      const formData = new FormData()
      formData.append('image', file)

      const response = await fetch('/api/remove-bg', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('处理失败')
      }

      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      setProcessedImage(url)
    } catch (error) {
      console.error('处理失败:', error)
      alert('图片处理失败，请重试！')
    } finally {
      setIsProcessing(false)
    }
  }, [])

  // 拖拽事件处理
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileUpload(file)
    }
  }, [handleFileUpload])

  // 点击上传
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileUpload(file)
    }
  }, [handleFileUpload])

  // 下载处理后的图片
  const handleDownload = useCallback(() => {
    if (!processedImage) return
    const link = document.createElement('a')
    link.href = processedImage
    link.download = 'background-removed.png'
    link.click()
  }, [processedImage])

  // 重置
  const handleReset = useCallback(() => {
    setOriginalImage(null)
    setProcessedImage(null)
  }, [])

  return (
    <main className="min-h-screen p-8 bg-gradient-to-b from-gray-100 to-white">
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🖼️ 图片背景移除工具
          </h1>
          <p className="text-gray-600">
            一键移除图片背景，支持拖拽上传
          </p>
        </div>

        {/* 上传区域 */}
        {!originalImage && (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              border-4 border-dashed rounded-2xl p-16 text-center cursor-pointer
              transition-all duration-300 ease-in-out
              ${isDragging 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}
            `}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleInputChange}
              className="hidden"
              id="fileInput"
            />
            <label htmlFor="fileInput" className="cursor-pointer">
              <div className="text-6xl mb-4">📤</div>
              <p className="text-xl font-medium text-gray-700 mb-2">
                拖拽图片到这里
              </p>
              <p className="text-gray-500">
                或点击选择文件
              </p>
              <p className="text-sm text-gray-400 mt-2">
                支持 JPG、PNG、WEBP 格式
              </p>
            </label>
          </div>
        )}

        {/* 处理中状态 */}
        {isProcessing && (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">AI 正在处理中，请稍候...</p>
          </div>
        )}

        {/* 结果展示 */}
        {originalImage && !isProcessing && (
          <div className="space-y-6">
            {/* 对比展示 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 原始图片 */}
              <div className="bg-white rounded-xl shadow-lg p-4">
                <h3 className="text-lg font-medium text-gray-700 mb-3">📷 原始图片</h3>
                <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={originalImage}
                    alt="原始图片"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* 处理后图片 */}
              <div className="bg-white rounded-xl shadow-lg p-4">
                <h3 className="text-lg font-medium text-gray-700 mb-3">✨ 处理后</h3>
                <div 
                  className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden"
                  style={{
                    backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)',
                    backgroundSize: '20px 20px',
                    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                  }}
                >
                  {processedImage ? (
                    <img
                      src={processedImage}
                      alt="处理后图片"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      处理失败
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex justify-center gap-4">
              <button
                onClick={handleDownload}
                disabled={!processedImage}
                className={`
                  px-6 py-3 rounded-lg font-medium transition-all
                  ${processedImage
                    ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                `}
              >
                📥 下载图片
              </button>
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-lg font-medium bg-gray-200 hover:bg-gray-300 text-gray-700 transition-all"
              >
                🔄 重新上传
              </button>
            </div>
          </div>
        )}

        {/* 底部说明 */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>💡 提示：处理后的图片为透明背景 PNG 格式</p>
          <p className="mt-1">🤖 使用 AI 模型自动识别并移除背景</p>
        </div>
      </div>
    </main>
  )
}
