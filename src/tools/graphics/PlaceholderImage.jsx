import { useState, useMemo } from 'react'
import { Panel, Input, Button } from '../../components/ToolUI'

export default function PlaceholderImage() {
  const [width, setWidth] = useState(600)
  const [height, setHeight] = useState(400)
  const [text, setText] = useState('')
  const [bgColor, setBgColor] = useState('#232c3a')
  const [textColor, setTextColor] = useState('#eef1f6')

  const label = text || `${width} × ${height}`

  const dataUrl = useMemo(() => {
    const w = Math.max(1, Number(width) || 1)
    const h = Math.max(1, Number(height) || 1)
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = bgColor
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = textColor
    ctx.font = `${Math.max(12, Math.round(Math.min(w, h) / 8))}px sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(label, w / 2, h / 2)
    return canvas.toDataURL('image/png')
  }, [width, height, label, bgColor, textColor])

  const download = () => {
    const link = document.createElement('a')
    link.download = `placeholder-${width}x${height}.png`
    link.href = dataUrl
    link.click()
  }

  return (
    <div className="space-y-4">
      <Panel label="Dimensions">
        <div className="flex flex-wrap gap-3">
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Width</div>
            <Input type="number" value={width} onChange={(e) => setWidth(e.target.value)} className="w-28" />
          </div>
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Height</div>
            <Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="w-28" />
          </div>
        </div>
      </Panel>

      <Panel label="Text & colors">
        <div className="space-y-3">
          <Input placeholder="Text (defaults to dimensions)" value={text} onChange={(e) => setText(e.target.value)} />
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-[var(--text-mid)]">
              Background
              <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-9 w-14 rounded border border-[var(--line)] bg-transparent" />
            </label>
            <label className="flex items-center gap-2 text-sm text-[var(--text-mid)]">
              Text
              <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="h-9 w-14 rounded border border-[var(--line)] bg-transparent" />
            </label>
          </div>
        </div>
      </Panel>

      <Panel label="Preview">
        <img src={dataUrl} alt="placeholder" className="max-h-72 w-full rounded-lg border border-[var(--line)] object-contain" />
        <Button className="mt-3" onClick={download}>Download PNG</Button>
      </Panel>
    </div>
  )
}
