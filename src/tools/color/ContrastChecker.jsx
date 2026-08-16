import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'
import { contrastRatio } from './colorUtils'

export default function ContrastChecker() {
  const [fg, setFg] = useState('#eef1f6')
  const [bg, setBg] = useState('#090c11')

  const ratio = useMemo(() => {
    try { return contrastRatio(fg, bg) } catch { return null }
  }, [fg, bg])

  const passes = (min) => ratio !== null && ratio >= min

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel label="Text color">
          <div className="flex items-center gap-3">
            <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-11 w-16 rounded border border-[var(--line)] bg-transparent" />
            <Input value={fg} onChange={(e) => setFg(e.target.value)} />
          </div>
        </Panel>
        <Panel label="Background color">
          <div className="flex items-center gap-3">
            <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-11 w-16 rounded border border-[var(--line)] bg-transparent" />
            <Input value={bg} onChange={(e) => setBg(e.target.value)} />
          </div>
        </Panel>
      </div>
      <div className="rounded-xl border border-[var(--line)] p-8 text-center text-xl" style={{ background: bg, color: fg }}>
        The quick brown fox jumps over the lazy dog
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Readout label="Contrast ratio" value={ratio ? ratio.toFixed(2) + ':1' : '\u2014'} />
        <Readout label="AA (4.5:1)" value={passes(4.5) ? 'Pass' : 'Fail'} mono={false} />
        <Readout label="AAA (7:1)" value={passes(7) ? 'Pass' : 'Fail'} mono={false} />
      </div>
    </div>
  )
}
