import { useState, useMemo } from 'react'
import { Panel, Input, CopyButton } from '../../components/ToolUI'
import { hexToRgb, rgbToHex } from './colorUtils'

export default function ColorMixer() {
  const [a, setA] = useState('#ffb454')
  const [b, setB] = useState('#5ec8ff')
  const [ratio, setRatio] = useState(50)

  const mixed = useMemo(() => {
    const rgbA = hexToRgb(a)
    const rgbB = hexToRgb(b)
    if (!rgbA || !rgbB) return null
    const t = ratio / 100
    return rgbToHex(
      rgbA.r + (rgbB.r - rgbA.r) * t,
      rgbA.g + (rgbB.g - rgbA.g) * t,
      rgbA.b + (rgbB.b - rgbA.b) * t
    )
  }, [a, b, ratio])

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel label="Color A">
          <div className="flex items-center gap-3">
            <input type="color" value={a} onChange={(e) => setA(e.target.value)} className="h-11 w-16 rounded border border-[var(--line)] bg-transparent" />
            <Input value={a} onChange={(e) => setA(e.target.value)} />
          </div>
        </Panel>
        <Panel label="Color B">
          <div className="flex items-center gap-3">
            <input type="color" value={b} onChange={(e) => setB(e.target.value)} className="h-11 w-16 rounded border border-[var(--line)] bg-transparent" />
            <Input value={b} onChange={(e) => setB(e.target.value)} />
          </div>
        </Panel>
      </div>
      <Panel label={`Mix: ${ratio}% toward B`}>
        <input type="range" min={0} max={100} value={ratio} onChange={(e) => setRatio(Number(e.target.value))} className="w-full accent-[var(--signal)]" />
      </Panel>
      <div className="h-24 rounded-xl border border-[var(--line)]" style={{ background: mixed || '#000' }} />
      <Panel label="Result">
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm">{mixed}</span>
          <CopyButton value={mixed} />
        </div>
      </Panel>
    </div>
  )
}
