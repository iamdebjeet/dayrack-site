import { useState } from 'react'
import { Panel, Button, Readout } from '../../components/ToolUI'

function formatBytes(n) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / (1024 * 1024)).toFixed(2)} MB`
}

export default function ImageCompressor() {
  const [img, setImg] = useState(null)
  const [origSize, setOrigSize] = useState(0)
  const [quality, setQuality] = useState(0.7)
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    setOrigSize(f.size)
    const url = URL.createObjectURL(f)
    const image = new Image()
    image.onload = () => {
      setImg(image)
      setResult(null)
    }
    image.src = url
  }

  const compress = () => {
    if (!img) return
    setBusy(true)
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)
    canvas.toBlob((blob) => {
      setResult({ url: URL.createObjectURL(blob), size: blob.size })
      setBusy(false)
    }, 'image/jpeg', quality)
  }

  const download = () => {
    if (!result) return
    const link = document.createElement('a')
    link.download = 'compressed.jpg'
    link.href = result.url
    link.click()
  }

  return (
    <div className="space-y-4">
      <Panel label="Upload image">
        <input type="file" accept="image/*" onChange={onFile} className="font-mono text-sm text-[var(--text-hi)]" />
      </Panel>

      {img && (
        <>
          <Panel label={`Quality: ${Math.round(quality * 100)}%`}>
            <input
              type="range" min={0.05} max={1} step={0.05}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-[var(--signal)]"
            />
            <Button className="mt-3" onClick={compress} disabled={busy}>{busy ? 'Compressing...' : 'Compress'}</Button>
          </Panel>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Panel label="Original">
              <img src={img.src} alt="original" className="max-h-56 w-full rounded-lg object-contain" />
              <div className="mt-3"><Readout label="Size" value={formatBytes(origSize)} /></div>
            </Panel>
            <Panel label="Compressed">
              {result ? (
                <>
                  <img src={result.url} alt="compressed" className="max-h-56 w-full rounded-lg object-contain" />
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <Readout label="Size" value={formatBytes(result.size)} />
                    <Readout label="Saved" value={`${Math.max(0, Math.round((1 - result.size / origSize) * 100))}%`} />
                  </div>
                  <Button variant="ghost" className="mt-3" onClick={download}>Download JPG</Button>
                </>
              ) : (
                <div className="flex h-full min-h-32 items-center justify-center text-sm text-[var(--text-dim)]">Run compress to preview</div>
              )}
            </Panel>
          </div>
        </>
      )}
    </div>
  )
}
