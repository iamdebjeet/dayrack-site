import { useState, useMemo } from 'react'
import { Panel, Input, Select } from '../../components/ToolUI'

const UNITS = ['B', 'KB', 'MB', 'GB', 'TB']

export default function FileSizeConverter() {
  const [value, setValue] = useState(1)
  const [unit, setUnit] = useState('MB')

  const bytes = useMemo(() => {
    const n = Number(value) || 0
    const power = UNITS.indexOf(unit)
    return n * Math.pow(1024, power)
  }, [value, unit])

  const results = useMemo(() => UNITS.map((u, i) => ({
    unit: u,
    value: bytes / Math.pow(1024, i),
  })), [bytes])

  return (
    <div className="space-y-4">
      <Panel label="Enter a size">
        <div className="flex flex-wrap items-end gap-3">
          <Input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="w-40" />
          <Select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-28">
            {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
          </Select>
        </div>
      </Panel>

      <Panel label="Converted">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {results.map((r) => (
            <div key={r.unit} className="rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-2">
              <div className="font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">{r.unit}</div>
              <div className="mt-0.5 break-all font-mono text-sm text-[var(--text-hi)]">
                {r.value >= 1000 || (r.value !== 0 && r.value < 0.001)
                  ? r.value.toExponential(3)
                  : Number(r.value.toFixed(6)).toString()}
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}
