import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

export default function PercentageCalculator() {
  const [x, setX] = useState(20)
  const [y, setY] = useState(150)

  const [a, setA] = useState(50)
  const [b, setB] = useState(80)

  const whatIsXofY = useMemo(() => ((Number(x) / 100) * Number(y)).toFixed(2), [x, y])
  const change = useMemo(() => {
    const va = Number(a), vb = Number(b)
    if (!va) return '\u2014'
    return (((vb - va) / va) * 100).toFixed(2) + '%'
  }, [a, b])

  return (
    <div className="space-y-4">
      <Panel label="X% of Y">
        <div className="flex flex-wrap items-center gap-3">
          <Input type="number" value={x} onChange={(e) => setX(e.target.value)} className="w-28" />
          <span className="text-[var(--text-mid)]">% of</span>
          <Input type="number" value={y} onChange={(e) => setY(e.target.value)} className="w-28" />
        </div>
        <div className="mt-3">
          <Readout label="Result" value={whatIsXofY} />
        </div>
      </Panel>
      <Panel label="Percentage change from A to B">
        <div className="flex flex-wrap items-center gap-3">
          <Input type="number" value={a} onChange={(e) => setA(e.target.value)} className="w-28" />
          <span className="text-[var(--text-mid)]">\u2192</span>
          <Input type="number" value={b} onChange={(e) => setB(e.target.value)} className="w-28" />
        </div>
        <div className="mt-3">
          <Readout label="Change" value={change} />
        </div>
      </Panel>
    </div>
  )
}
