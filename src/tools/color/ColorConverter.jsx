import { useState, useMemo } from 'react'
import { Panel, Input, Readout, CopyButton } from '../../components/ToolUI'
import { hexToRgb, rgbToHsl } from './colorUtils'

export default function ColorConverter() {
  const [hex, setHex] = useState('#ffb454')

  const rgb = useMemo(() => hexToRgb(hex), [hex])
  const hsl = useMemo(() => (rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null), [rgb])

  const rgbStr = rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : 'Invalid hex'
  const hslStr = hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : 'Invalid hex'

  return (
    <div className="space-y-4">
      <Panel label="Pick or type a color">
        <div className="flex items-center gap-3">
          <input type="color" value={/^#[0-9a-f]{6}$/i.test(hex) ? hex : '#000000'} onChange={(e) => setHex(e.target.value)} className="h-11 w-16 rounded border border-[var(--line)] bg-transparent" />
          <Input value={hex} onChange={(e) => setHex(e.target.value)} placeholder="#ffb454" />
        </div>
      </Panel>
      <div
        className="h-20 rounded-xl border border-[var(--line)]"
        style={{ background: rgb ? hex : 'repeating-linear-gradient(45deg, #333 0 10px, #222 10px 20px)' }}
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <Panel label="HEX">
          <div className="flex items-center justify-between"><span className="font-mono text-sm">{hex}</span><CopyButton value={hex} /></div>
        </Panel>
        <Panel label="RGB">
          <div className="flex items-center justify-between"><span className="font-mono text-sm">{rgbStr}</span><CopyButton value={rgbStr} /></div>
        </Panel>
        <Panel label="HSL">
          <div className="flex items-center justify-between"><span className="font-mono text-sm">{hslStr}</span><CopyButton value={hslStr} /></div>
        </Panel>
      </div>
    </div>
  )
}
