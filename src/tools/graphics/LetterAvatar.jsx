import { useState, useMemo } from 'react'
import { Panel, Input, Button } from '../../components/ToolUI'

const PALETTE = ['#ffb454', '#5ec8ff', '#6fdc9e', '#ff6b6b', '#c792ea', '#f78c6c', '#82aaff', '#89ddff']

function initialsOf(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function hashColor(name) {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0
  return PALETTE[h % PALETTE.length]
}

export default function LetterAvatar() {
  const [name, setName] = useState('Ada Lovelace')
  const [size, setSize] = useState(256)
  const [color, setColor] = useState('')

  const initials = initialsOf(name)
  const bg = color || hashColor(name || 'A')

  const dataUrl = useMemo(() => {
    const s = Math.max(32, Number(size) || 256)
    const canvas = document.createElement('canvas')
    canvas.width = s
    canvas.height = s
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = bg
    ctx.beginPath()
    ctx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#0a0a0a'
    ctx.font = `600 ${Math.round(s * 0.4)}px sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(initials, s / 2, s / 2 + s * 0.02)
    return canvas.toDataURL('image/png')
  }, [size, initials, bg])

  const download = () => {
    const link = document.createElement('a')
    link.download = `avatar-${initials.toLowerCase()}.png`
    link.href = dataUrl
    link.click()
  }

  return (
    <div className="space-y-4">
      <Panel label="Name">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
      </Panel>

      <Panel label="Options">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Size (px)</div>
            <Input type="number" value={size} onChange={(e) => setSize(e.target.value)} className="w-28" />
          </div>
          <label className="flex items-center gap-2 pb-2 text-sm text-[var(--text-mid)]">
            Background
            <input type="color" value={bg} onChange={(e) => setColor(e.target.value)} className="h-9 w-14 rounded border border-[var(--line)] bg-transparent" />
          </label>
          <Button variant="ghost" onClick={() => setColor('')}>Random from name</Button>
        </div>
      </Panel>

      <Panel label="Preview">
        <img src={dataUrl} alt="avatar" className="h-32 w-32 rounded-full" />
        <Button className="mt-4" onClick={download}>Download PNG</Button>
      </Panel>
    </div>
  )
}
