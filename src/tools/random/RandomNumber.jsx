import { useState } from 'react'
import { Panel, Input, Button, Readout } from '../../components/ToolUI'

export default function RandomNumber() {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [allowDecimals, setAllowDecimals] = useState(false)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])

  const generate = () => {
    const lo = Number(min)
    const hi = Number(max)
    if (Number.isNaN(lo) || Number.isNaN(hi) || lo > hi) return
    const val = allowDecimals
      ? (lo + Math.random() * (hi - lo)).toFixed(2)
      : Math.floor(lo + Math.random() * (hi - lo + 1))
    setResult(val)
    setHistory((h) => [val, ...h].slice(0, 8))
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel label="Minimum">
          <Input type="number" value={min} onChange={(e) => setMin(e.target.value)} />
        </Panel>
        <Panel label="Maximum">
          <Input type="number" value={max} onChange={(e) => setMax(e.target.value)} />
        </Panel>
      </div>
      <label className="flex items-center gap-2 text-sm text-[var(--text-mid)]">
        <input type="checkbox" checked={allowDecimals} onChange={(e) => setAllowDecimals(e.target.checked)} />
        Allow decimals
      </label>
      <Button onClick={generate}>Generate</Button>
      <Readout label="Result" value={result ?? '\u2014'} />
      {history.length > 0 && (
        <Panel label="Recent">
          <div className="flex flex-wrap gap-2 font-mono text-sm text-[var(--text-mid)]">
            {history.map((h, i) => <span key={i} className="rounded bg-[var(--bg-raised)] px-2 py-1">{h}</span>)}
          </div>
        </Panel>
      )}
    </div>
  )
}
