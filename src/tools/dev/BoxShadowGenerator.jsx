import { useState, useMemo } from 'react'
import { Panel, CopyButton } from '../../components/ToolUI'

export default function BoxShadowGenerator() {
  const [offsetX, setOffsetX] = useState(0)
  const [offsetY, setOffsetY] = useState(8)
  const [blur, setBlur] = useState(24)
  const [spread, setSpread] = useState(0)
  const [color, setColor] = useState('#000000')
  const [opacity, setOpacity] = useState(0.35)
  const [inset, setInset] = useState(false)

  const rgba = useMemo(() => {
    const r = parseInt(color.slice(1, 3), 16)
    const g = parseInt(color.slice(3, 5), 16)
    const b = parseInt(color.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
  }, [color, opacity])

  const css = `box-shadow: ${inset ? 'inset ' : ''}${offsetX}px ${offsetY}px ${blur}px ${spread}px ${rgba};`

  const slider = (label, value, setValue, min, max) => (
    <div>
      <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">{label}: {value}px</div>
      <input type="range" min={min} max={max} value={value} onChange={(e) => setValue(Number(e.target.value))} className="w-full accent-[var(--signal)]" />
    </div>
  )

  return (
    <div className="space-y-4">
      <Panel label="Shadow controls">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {slider('Offset X', offsetX, setOffsetX, -50, 50)}
          {slider('Offset Y', offsetY, setOffsetY, -50, 50)}
          {slider('Blur', blur, setBlur, 0, 100)}
          {slider('Spread', spread, setSpread, -50, 50)}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-[var(--text-mid)]">
            Color
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-9 w-14 rounded border border-[var(--line)] bg-transparent" />
          </label>
          <div className="w-48">
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Opacity: {opacity}</div>
            <input type="range" min={0} max={1} step={0.05} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-[var(--signal)]" />
          </div>
          <label className="flex items-center gap-2 text-sm text-[var(--text-mid)]">
            <input type="checkbox" checked={inset} onChange={(e) => setInset(e.target.checked)} />
            Inset
          </label>
        </div>
      </Panel>

      <Panel label="Preview">
        <div className="flex h-40 items-center justify-center overflow-hidden rounded-lg bg-white">
          <div className="h-20 w-32 rounded-lg border border-slate-200 bg-slate-100" style={{ boxShadow: `${inset ? 'inset ' : ''}${offsetX}px ${offsetY}px ${blur}px ${spread}px ${rgba}` }} />
        </div>
      </Panel>

      <Panel label="CSS">
        <div className="flex items-center justify-between gap-3">
          <div className="break-all font-mono text-sm text-[var(--text-hi)]">{css}</div>
          <CopyButton value={css} />
        </div>
      </Panel>
    </div>
  )
}
