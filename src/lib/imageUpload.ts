const MAX_DIMENSION = 900
const JPEG_QUALITY = 0.72

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result)
      else reject(new Error('Không đọc được dữ liệu ảnh'))
    }
    reader.onerror = () => reject(new Error('Lỗi đọc file ảnh'))
    reader.readAsDataURL(file)
  })
}

export async function compressImageToDataUrl(file: File): Promise<string> {
  const dataUrl = await readAsDataUrl(file)

  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    return dataUrl
  }

  const probeCanvas = document.createElement('canvas')
  if (!probeCanvas.getContext('2d')) {
    return dataUrl
  }

  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(dataUrl)
          return
        }

        let { width, height } = img
        if (width <= 0 || height <= 0) {
          resolve(dataUrl)
          return
        }

        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          if (width >= height) {
            height = Math.round((height * MAX_DIMENSION) / width)
            width = MAX_DIMENSION
          } else {
            width = Math.round((width * MAX_DIMENSION) / height)
            height = MAX_DIMENSION
          }
        }

        canvas.width = width
        canvas.height = height
        ctx.drawImage(img, 0, 0, width, height)
        const compressed = canvas.toDataURL('image/jpeg', JPEG_QUALITY)
        resolve(compressed || dataUrl)
      } catch {
        resolve(dataUrl)
      }
    }
    img.onerror = () => resolve(dataUrl)
    img.src = dataUrl
  })
}
