import { useState } from 'react'
import { Panel, Input, Button } from '../../components/ToolUI'

export default function ImageResizer() {
  const [img, setImg] = useState(null)
  const [width, setWidth] = useState(400)
  const [height, setHeight] = useState(400)
  const [lockRatio, setLockRatio] = useState(true)
  const [result, setResult] = useState('')

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const url = URL.createObjectURL(f)
    const image = new Image()
    image.onload = () => {
      setImg(image)
      setWidth(image.naturalWidth)
      setHeight(image.naturalHeight)
      setResult('')
    }
    image.src = url
  }

  const onWidth = (v) => {
    setWidth(v)
    if (lockRatio && img) setHeight(Math.round((Number(v) || 0) * (img.naturalHeight / img.naturalWidth)))
  }
  const onHeight = (v) => {
    setHeight(v)
    if (lockRatio && img) setWidth(Math.round((Number(v) || 0) * (img.naturalWidth / img.naturalHeight)))
  }

  const process = () => {
    if (!img) return
    const w = Math.max(1, Number(width) || 1)
    const h = Math.max(1, Number(height) || 1)
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')

    // Cover-crop: center-crop source to the target aspect ratio, then scale to fit exactly.
    const targetRatio = w / h
    const srcRatio = img.naturalWidth / img.naturalHeight
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight
    if (srcRatio > targetRatio) {
      sw = img.naturalHeight * targetRatio
      sx = (img.naturalWidth - sw) / 2
    } else {
      sh = img.naturalWidth / targetRatio
      sy = (img.naturalHeight - sh) / 2
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
    setResult(canvas.toDataURL('image/png'))
  }

  const download = () => {
    if (!result) return
    const link = document.createElement('a')
    link.download = 'resized.png'
    link.href = result
    link.click()
  }

  return (
    <div className="space-y-4">
      <Panel label="Upload image">
        <input type="file" accept="image/*" onChange={onFile} className="font-mono text-sm text-[var(--text-hi)]" />
      </Panel>

      {img && (
        <>
          <Panel label="Target dimensions">
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Width</div>
                <Input type="number" value={width} onChange={(e) => onWidth(e.target.value)} className="w-28" />
              </div>
              <div>
                <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Height</div>
                <Input type="number" value={height} onChange={(e) => onHeight(e.target.value)} className="w-28" />
              </div>
              <label className="flex items-center gap-2 pb-2 text-sm text-[var(--text-mid)]">
                <input type="checkbox" checked={lockRatio} onChange={(e) => setLockRatio(e.target.checked)} />
                Lock aspect ratio
              </label>
              <Button onClick={process}>Crop & Resize</Button>
            </div>
          </Panel>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Panel label="Original">
              <img src={img.src} alt="original" className="max-h-64 w-full rounded-lg object-contain" />
              <div className="mt-2 font-mono text-xs text-[var(--text-dim)]">{img.naturalWidth} × {img.naturalHeight}</div>
            </Panel>
            <Panel label="Result">
              {result ? (
                <>
                  <img src={result} alt="resized" className="max-h-64 w-full rounded-lg object-contain" />
                  <div className="mt-2 font-mono text-xs text-[var(--text-dim)]">{width} × {height}</div>
                  <Button variant="ghost" className="mt-3" onClick={download}>Download PNG</Button>
                </>
              ) : (
                <div className="flex h-full min-h-32 items-center justify-center text-sm text-[var(--text-dim)]">Run Crop & Resize to preview</div>
              )}
            </Panel>
          </div>
        </>
      )}
    </div>
  )
}
