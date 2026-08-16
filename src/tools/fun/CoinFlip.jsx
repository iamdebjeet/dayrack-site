import { useState } from 'react'
import { Panel, Button, Readout } from '../../components/ToolUI'

export default function CoinFlip() {
  const [result, setResult] = useState(null)
  const [tally, setTally] = useState({ Heads: 0, Tails: 0 })
  const [flipping, setFlipping] = useState(false)

  const flip = () => {
    setFlipping(true)
    setTimeout(() => {
      const outcome = Math.random() < 0.5 ? 'Heads' : 'Tails'
      setResult(outcome)
      setTally((t) => ({ ...t, [outcome]: t[outcome] + 1 }))
      setFlipping(false)
    }, 400)
  }

  return (
    <div className="space-y-4">
      <Panel>
        <div className="flex flex-col items-center gap-4 py-4">
          <div
            className={`flex h-28 w-28 items-center justify-center rounded-full border-2 border-[var(--signal)] font-display text-xl text-[var(--signal)] transition-transform ${flipping ? 'animate-spin' : ''}`}
          >
            {flipping ? '...' : result || '?'}
          </div>
          <Button onClick={flip} disabled={flipping}>Flip coin</Button>
        </div>
      </Panel>
      <div className="grid grid-cols-2 gap-3">
        <Readout label="Heads" value={tally.Heads} />
        <Readout label="Tails" value={tally.Tails} />
      </div>
    </div>
  )
}
