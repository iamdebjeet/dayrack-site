import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b) }
function lcm(a, b) { return (a * b) / gcd(a, b) }

export default function GcdLcm() {
  const [a, setA] = useState(24)
  const [b, setB] = useState(36)

  const { g, l } = useMemo(() => {
    const na = Math.abs(Number(a)) || 0
    const nb = Math.abs(Number(b)) || 0
    if (!na || !nb) return { g: '\u2014', l: '\u2014' }
    return { g: gcd(na, nb), l: lcm(na, nb) }
  }, [a, b])

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel label="Number A">
          <Input type="number" value={a} onChange={(e) => setA(e.target.value)} />
        </Panel>
        <Panel label="Number B">
          <Input type="number" value={b} onChange={(e) => setB(e.target.value)} />
        </Panel>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Readout label="GCD" value={g} />
        <Readout label="LCM" value={l} />
      </div>
    </div>
  )
}
