import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

export default function CgpaConverter() {
  const [cgpa, setCgpa] = useState(8.5)
  const [multiplier, setMultiplier] = useState(9.5)

  const percentage = useMemo(() => (Number(cgpa) || 0) * (Number(multiplier) || 0), [cgpa, multiplier])

  return (
    <div className="space-y-4">
      <Panel label="CGPA">
        <Input type="number" step="0.01" min={0} max={10} value={cgpa} onChange={(e) => setCgpa(e.target.value)} />
      </Panel>

      <Panel label={`Multiplier: ${multiplier}`}>
        <input type="range" min={7} max={11} step={0.1} value={multiplier} onChange={(e) => setMultiplier(Number(e.target.value))} className="w-full accent-[var(--signal)]" />
        <p className="mt-2 text-xs text-[var(--text-dim)]">9.5 is the common formula used by many Indian universities (e.g. VTU, CBSE). Check your institution's exact multiplier.</p>
      </Panel>

      <Readout label="Percentage" value={`${percentage.toFixed(2)}%`} />
    </div>
  )
}
