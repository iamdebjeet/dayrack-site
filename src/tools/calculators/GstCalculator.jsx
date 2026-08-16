import { useState, useMemo } from 'react'
import { Panel, Input, Select, Readout } from '../../components/ToolUI'

export default function GstCalculator() {
  const [amount, setAmount] = useState(1000)
  const [rate, setRate] = useState(18)
  const [mode, setMode] = useState('add')

  const { base, gst, total } = useMemo(() => {
    const a = Number(amount) || 0
    const r = Number(rate) || 0
    if (mode === 'add') {
      const g = a * (r / 100)
      return { base: a, gst: g, total: a + g }
    }
    const b = a / (1 + r / 100)
    return { base: b, gst: a - b, total: a }
  }, [amount, rate, mode])

  return (
    <div className="space-y-4">
      <Panel label="Mode">
        <Select value={mode} onChange={(e) => setMode(e.target.value)} className="w-64">
          <option value="add">Add GST to amount</option>
          <option value="remove">Remove GST from total</option>
        </Select>
      </Panel>

      <Panel label={mode === 'add' ? 'Amount (excl. GST)' : 'Total amount (incl. GST)'}>
        <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </Panel>

      <Panel label={`GST rate: ${rate}%`}>
        <div className="flex flex-wrap gap-2">
          {[5, 12, 18, 28].map((r) => (
            <button
              key={r}
              onClick={() => setRate(r)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                Number(rate) === r ? 'border-[var(--signal)] bg-[var(--signal-dim)] text-[var(--signal)]' : 'border-[var(--line)] text-[var(--text-mid)] hover:border-[var(--pulse)]'
              }`}
            >
              {r}%
            </button>
          ))}
          <Input type="number" value={rate} onChange={(e) => setRate(e.target.value)} className="w-24" />
        </div>
      </Panel>

      <div className="grid grid-cols-3 gap-3">
        <Readout label="Base amount" value={base.toFixed(2)} />
        <Readout label="GST amount" value={gst.toFixed(2)} />
        <Readout label="Total" value={total.toFixed(2)} />
      </div>
    </div>
  )
}
