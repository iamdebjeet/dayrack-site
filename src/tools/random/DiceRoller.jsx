import { useState } from 'react'
import { Panel, Input, Button, Readout } from '../../components/ToolUI'

export default function DiceRoller() {
  const [sides, setSides] = useState(6)
  const [count, setCount] = useState(2)
  const [rolls, setRolls] = useState([4, 6])

  const roll = () => {
    const n = Math.min(20, Math.max(1, Number(count) || 1))
    const s = Math.max(2, Number(sides) || 6)
    setRolls(Array.from({ length: n }, () => 1 + Math.floor(Math.random() * s)))
  }

  const total = rolls.reduce((a, b) => a + b, 0)

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel label="Sides per die">
          <Input type="number" value={sides} onChange={(e) => setSides(e.target.value)} />
        </Panel>
        <Panel label="Number of dice">
          <Input type="number" min={1} max={20} value={count} onChange={(e) => setCount(e.target.value)} />
        </Panel>
      </div>
      <Button onClick={roll}>Roll</Button>
      <div className="flex flex-wrap gap-3">
        {rolls.map((r, i) => (
          <div key={i} className="flex h-16 w-16 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg-raised)] font-mono text-2xl text-[var(--signal)]">
            {r}
          </div>
        ))}
      </div>
      <Readout label="Total" value={total} />
    </div>
  )
}
