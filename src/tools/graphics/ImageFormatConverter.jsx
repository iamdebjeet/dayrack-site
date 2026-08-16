import { useState } from 'react'
import { Panel, Select, Button } from '../../components/ToolUI'

const FORMATS = [
  { id: 'image/png', label: 'PNG', ext: 'png' },
  { id: 'image/jpeg', label: 'JPG', ext: 'jpg' },
  { id: 'image/webp', label: 'WebP', ext: 'webp' },
]

export default function ImageFormatConverter() {
  const [img, setImg] = useState(null)
  const [format, setFormat] = useState('image/png')
  const [result, setResult] = useState('')

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const url = URL.createObjectURL(f)
    const image = new Image()
    image.onload = () => {
      setImg(image)
      setResult('')
    }
    image.src = url
  }

  const convert = () => {
    if (!img) return
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d')
    if (format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    ctx.drawImage(img, 0, 0)
    setResult(canvas.toDataURL(format, 0.92))
  }

  const download = () => {
    if (!result) return
    const ext = FORMATS.find((f) => f.id === format)?.ext || 'png'
    const link = document.createElement('a')
    link.download = `converted.${ext}`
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
          <Panel label="Convert to">
            <div className="flex flex-wrap items-center gap-3">
              <Select value={format} onChange={(e) => setFormat(e.target.value)} className="w-40">
                {FORMATS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
              </Select>
              <Button onClick={convert}>Convert</Button>
            </div>
          </Panel>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Panel label="Original">
              <img src={img.src} alt="original" className="max-h-64 w-full rounded-lg object-contain" />
            </Panel>
            <Panel label="Result">
              {result ? (
                <>
                  <img src={result} alt="converted" className="max-h-64 w-full rounded-lg object-contain" />
                  <Button variant="ghost" className="mt-3" onClick={download}>Download</Button>
                </>
              ) : (
                <div className="flex h-full min-h-32 items-center justify-center text-sm text-[var(--text-dim)]">Run Convert to preview</div>
              )}
            </Panel>
          </div>
        </>
      )}
    </div>
  )
}
