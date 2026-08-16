import { useState, useMemo } from 'react'
import { Panel, Select, Input, Button, CopyButton } from '../../components/ToolUI'

export default function CssGradientGenerator() {
  const [type, setType] = useState('linear')
  const [angle, setAngle] = useState(90)
  const [colors, setColors] = useState(['#ffb454', '#5ec8ff'])

  const setColor = (i, v) => setColors(colors.map((c, idx) => (idx === i ? v : c)))
  const addColor = () => setColors([...colors, '#ffffff'])
  const removeColor = (i) => setColors(colors.filter((_, idx) => idx !== i))

  const css = useMemo(() => {
    const stops = colors.join(', ')
    const fn = type === 'linear' ? `linear-gradient(${angle}deg, ${stops})` : `radial-gradient(circle, ${stops})`
    return `background: ${fn};`
  }, [type, angle, colors])

  const previewStyle = useMemo(() => {
    const stops = colors.join(', ')
    return type === 'linear'
      ? { background: `linear-gradient(${angle}deg, ${stops})` }
      : { background: `radial-gradient(circle, ${stops})` }
  }, [type, angle, colors])

  return (
    <div className="space-y-4">
      <Panel label="Type & direction">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Type</div>
            <Select value={type} onChange={(e) => setType(e.target.value)} className="w-36">
              <option value="linear">Linear</option>
              <option value="radial">Radial</option>
            </Select>
          </div>
          {type === 'linear' && (
            <div>
              <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Angle: {angle}°</div>
              <input type="range" min={0} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-48 accent-[var(--signal)]" />
            </div>
          )}
        </div>
      </Panel>

      <Panel label="Colors">
        <div className="space-y-2">
          {colors.map((c, i) => (
            <div key={i} className="flex items-center gap-3">
              <input type="color" value={c} onChange={(e) => setColor(i, e.target.value)} className="h-9 w-14 rounded border border-[var(--line)] bg-transparent" />
              <Input value={c} onChange={(e) => setColor(i, e.target.value)} className="w-32" />
              {colors.length > 2 && (
                <button onClick={() => removeColor(i)} className="font-mono text-xs text-[var(--warn)] hover:underline">Remove</button>
              )}
            </div>
          ))}
          <Button variant="ghost" onClick={addColor}>+ Add color</Button>
        </div>
      </Panel>

      <Panel label="Preview">
        <div className="h-32 w-full rounded-lg border border-[var(--line)]" style={previewStyle} />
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
