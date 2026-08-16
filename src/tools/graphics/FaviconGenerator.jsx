import { useState } from 'react'
import JSZip from 'jszip'
import { Panel, Button } from '../../components/ToolUI'

const SIZES = [
  { size: 16, name: 'favicon-16x16.png' },
  { size: 32, name: 'favicon-32x32.png' },
  { size: 48, name: 'favicon-48x48.png' },
  { size: 180, name: 'apple-touch-icon.png' },
]

function drawSquare(img, size) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const src = Math.min(img.naturalWidth, img.naturalHeight)
  const sx = (img.naturalWidth - src) / 2
  const sy = (img.naturalHeight - src) / 2
  ctx.drawImage(img, sx, sy, src, src, 0, 0, size, size)
  return canvas
}

export default function FaviconGenerator() {
  const [img, setImg] = useState(null)
  const [previews, setPreviews] = useState([])
  const [busy, setBusy] = useState(false)

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const url = URL.createObjectURL(f)
    const image = new Image()
    image.onload = () => {
      setImg(image)
      setPreviews(SIZES.map(({ size, name }) => {
        const canvas = drawSquare(image, size)
        return { size, name, url: canvas.toDataURL('image/png') }
      }))
    }
    image.src = url
  }

  const downloadOne = (p) => {
    const link = document.createElement('a')
    link.download = p.name
    link.href = p.url
    link.click()
  }

  const downloadZip = async () => {
    if (!img) return
    setBusy(true)
    try {
      const zip = new JSZip()
      for (const { size, name } of SIZES) {
        const canvas = drawSquare(img, size)
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
        zip.file(name, blob)
      }
      const content = await zip.generateAsync({ type: 'blob' })
      const link = document.createElement('a')
      link.download = 'favicons.zip'
      link.href = URL.createObjectURL(content)
      link.click()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-4">
      <Panel label="Upload image">
        <input type="file" accept="image/*" onChange={onFile} className="font-mono text-sm text-[var(--text-hi)]" />
        <p className="mt-2 text-xs text-[var(--text-dim)]">Square images work best — off-square images are center-cropped.</p>
      </Panel>

      {previews.length > 0 && (
        <Panel label="Generated sizes">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {previews.map((p) => (
              <div key={p.size} className="flex flex-col items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] p-3">
                <img src={p.url} alt={p.name} className="h-16 w-16 rounded" style={{ imageRendering: 'pixelated' }} />
                <div className="font-mono text-[10px] text-[var(--text-dim)]">{p.size}x{p.size}</div>
                <Button variant="ghost" className="w-full text-xs" onClick={() => downloadOne(p)}>Download</Button>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Button onClick={downloadZip} disabled={busy}>{busy ? 'Zipping...' : 'Download all as .zip'}</Button>
          </div>
        </Panel>
      )}
    </div>
  )
}
