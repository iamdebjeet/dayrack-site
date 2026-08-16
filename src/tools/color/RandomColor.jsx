import { useState } from 'react'
import { Panel, Button, CopyButton } from '../../components/ToolUI'
import { randomHex } from './colorUtils'

export default function RandomColor() {
  const [colors, setColors] = useState(() => Array.from({ length: 6 }, randomHex))

  return (
    <div className="space-y-4">
      <Button onClick={() => setColors(Array.from({ length: 6 }, randomHex))}>Generate new colors</Button>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {colors.map((c, i) => (
          <div key={i} className="overflow-hidden rounded-lg border border-[var(--line)]">
            <div className="h-24" style={{ background: c }} />
            <div className="flex items-center justify-between bg-[var(--bg-panel)] px-2 py-2">
              <span className="font-mono text-xs">{c}</span>
              <CopyButton value={c} label="\u2398" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
