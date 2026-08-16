import { useState, useMemo } from 'react'
import { Panel, Input, Select } from '../../components/ToolUI'

const GROUPS = {
  Length: {
    units: { meter: 1, kilometer: 1000, centimeter: 0.01, mile: 1609.34, yard: 0.9144, foot: 0.3048, inch: 0.0254 },
  },
  Weight: {
    units: { kilogram: 1, gram: 0.001, milligram: 0.000001, pound: 0.453592, ounce: 0.0283495, ton: 1000 },
  },
  Temperature: { special: true },
}

function convertTemp(value, from, to) {
  let celsius
  if (from === 'Celsius') celsius = value
  else if (from === 'Fahrenheit') celsius = (value - 32) * (5 / 9)
  else celsius = value - 273.15

  if (to === 'Celsius') return celsius
  if (to === 'Fahrenheit') return celsius * (9 / 5) + 32
  return celsius + 273.15
}

export default function UnitConverter() {
  const [group, setGroup] = useState('Length')
  const isTemp = group === 'Temperature'
  const units = isTemp ? ['Celsius', 'Fahrenheit', 'Kelvin'] : Object.keys(GROUPS[group].units)

  const [from, setFrom] = useState(units[0])
  const [to, setTo] = useState(units[1])
  const [value, setValue] = useState(1)

  const handleGroupChange = (g) => {
    setGroup(g)
    const u = g === 'Temperature' ? ['Celsius', 'Fahrenheit', 'Kelvin'] : Object.keys(GROUPS[g].units)
    setFrom(u[0])
    setTo(u[1])
  }

  const result = useMemo(() => {
    const v = Number(value)
    if (Number.isNaN(v)) return ''
    if (isTemp) return convertTemp(v, from, to).toFixed(2)
    const meters = v * GROUPS[group].units[from]
    return (meters / GROUPS[group].units[to]).toFixed(6).replace(/\.?0+$/, '')
  }, [value, from, to, group, isTemp])

  return (
    <div className="space-y-4">
      <Panel label="Category">
        <div className="flex flex-wrap gap-2">
          {Object.keys(GROUPS).map((g) => (
            <button
              key={g}
              onClick={() => handleGroupChange(g)}
              className={`rounded-lg border px-4 py-2 text-sm ${group === g ? 'border-[var(--signal)] text-[var(--signal)]' : 'border-[var(--line)] text-[var(--text-mid)]'}`}
            >
              {g}
            </button>
          ))}
        </div>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel label="From">
          <Input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="mb-3" />
          <Select value={from} onChange={(e) => setFrom(e.target.value)}>
            {units.map((u) => <option key={u} value={u}>{u}</option>)}
          </Select>
        </Panel>
        <Panel label="To">
          <div className="mb-3 font-mono text-2xl text-[var(--signal)]">{result}</div>
          <Select value={to} onChange={(e) => setTo(e.target.value)}>
            {units.map((u) => <option key={u} value={u}>{u}</option>)}
          </Select>
        </Panel>
      </div>
    </div>
  )
}
