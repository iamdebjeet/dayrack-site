import { useState } from 'react'
import { Panel, Button, Input, CopyButton } from '../../components/ToolUI'

export default function UuidGenerator() {
  const [count, setCount] = useState(5)
  const [list, setList] = useState(() => Array.from({ length: 5 }, () => crypto.randomUUID()))

  const generate = () => {
    const n = Math.min(100, Math.max(1, Number(count) || 1))
    setList(Array.from({ length: n }, () => crypto.randomUUID()))
  }

  const allText = list.join('\n')

  return (
    <div className="space-y-4">
      <Panel label="How many?">
        <div className="flex items-center gap-3">
          <Input type="number" min={1} max={100} value={count} onChange={(e) => setCount(e.target.value)} className="w-24" />
          <Button onClick={generate}>Generate</Button>
        </div>
      </Panel>
      <Panel label={`${list.length} UUID(s)`}>
        <div className="max-h-72 space-y-1 overflow-auto">
          {list.map((id, i) => (
            <div key={i} className="flex items-center justify-between gap-2 font-mono text-sm text-[var(--text-hi)]">
              <span>{id}</span>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <CopyButton value={allText} label="Copy all" />
        </div>
      </Panel>
    </div>
  )
}
