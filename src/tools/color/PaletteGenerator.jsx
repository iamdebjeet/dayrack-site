import { useState, useMemo } from 'react'
import { Panel, Input, CopyButton } from '../../components/ToolUI'
import { hexToRgb, rgbToHsl, hslToRgb, rgbToHex } from './colorUtils'

export default function PaletteGenerator() {
  const [hex, setHex] = useState('#5ec8ff')

  const palette = useMemo(() => {
    const rgb = hexToRgb(hex)
    if (!rgb) return []
    const { h, s } = rgbToHsl(rgb.r, rgb.g, rgb.b)
    const lightnesses = [85, 70, 55, 40, 25]
    return lightnesses.map((l) => {
      const c = hslToRgb(h, s, l)
      return rgbToHex(c.r, c.g, c.b)
    })
  }, [hex])

  return (
    <div className="space-y-4">
      <Panel label="Base color">
        <div className="flex items-center gap-3">
          <input type="color" value={/^#[0-9a-f]{6}$/i.test(hex) ? hex : '#000000'} onChange={(e) => setHex(e.target.value)} className="h-11 w-16 rounded border border-[var(--line)] bg-transparent" />
          <Input value={hex} onChange={(e) => setHex(e.target.value)} />
        </div>
      </Panel>
      <div className="grid grid-cols-5 gap-2">
        {palette.map((c) => (
          <div key={c} className="overflow-hidden rounded-lg border border-[var(--line)]">
            <div className="h-20" style={{ background: c }} />
            <div className="flex items-center justify-between bg-[var(--bg-panel)] px-2 py-2">
              <span className="font-mono text-[11px]">{c}</span>
              <CopyButton value={c} label="\u2398" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
