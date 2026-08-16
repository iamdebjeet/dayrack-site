import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

export default function BaseConverter() {
  const [decimal, setDecimal] = useState('255')

  const bases = useMemo(() => {
    const n = parseInt(decimal, 10)
    if (Number.isNaN(n)) return null
    return {
      Binary: n.toString(2),
      Octal: n.toString(8),
      Decimal: n.toString(10),
      Hexadecimal: n.toString(16).toUpperCase(),
    }
  }, [decimal])

  const handleInput = (base) => (e) => {
    const val = e.target.value
    const n = parseInt(val, base)
    if (!Number.isNaN(n)) setDecimal(String(n))
  }

  return (
    <div className="space-y-4">
      <Panel label="Enter a decimal number">
        <Input type="number" value={decimal} onChange={(e) => setDecimal(e.target.value)} />
      </Panel>
      {bases && (
        <div className="grid gap-3 sm:grid-cols-2">
          {Object.entries(bases).map(([label, val]) => (
            <Panel key={label} label={label}>
              <Input
                value={val}
                onChange={handleInput(label === 'Binary' ? 2 : label === 'Octal' ? 8 : label === 'Hexadecimal' ? 16 : 10)}
              />
            </Panel>
          ))}
        </div>
      )}
    </div>
  )
}
