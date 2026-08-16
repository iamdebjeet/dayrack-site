import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

export default function TipCalculator() {
  const [bill, setBill] = useState(1200)
  const [tipPct, setTipPct] = useState(10)
  const [people, setPeople] = useState(4)

  const { tip, total, perPerson } = useMemo(() => {
    const b = Number(bill) || 0
    const t = b * (Number(tipPct) / 100)
    const tot = b + t
    const n = Math.max(1, Number(people) || 1)
    return { tip: t, total: tot, perPerson: tot / n }
  }, [bill, tipPct, people])

  return (
    <div className="space-y-4">
      <Panel label="Bill amount">
        <Input type="number" value={bill} onChange={(e) => setBill(e.target.value)} />
      </Panel>
      <Panel label={`Tip percentage: ${tipPct}%`}>
        <input type="range" min={0} max={30} value={tipPct} onChange={(e) => setTipPct(e.target.value)} className="w-full accent-[var(--signal)]" />
      </Panel>
      <Panel label="Split between">
        <Input type="number" min={1} value={people} onChange={(e) => setPeople(e.target.value)} className="w-28" />
      </Panel>
      <div className="grid grid-cols-3 gap-3">
        <Readout label="Tip" value={tip.toFixed(2)} />
        <Readout label="Total" value={total.toFixed(2)} />
        <Readout label="Per person" value={perPerson.toFixed(2)} />
      </div>
    </div>
  )
}
