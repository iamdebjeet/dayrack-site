import { useState } from 'react'
import { Panel, Input, Button, TextArea, Readout } from '../../components/ToolUI'

export default function SpinnerWheel() {
  const [raw, setRaw] = useState('Pizza\nSushi\nTacos\nSalad\nBurgers')
  const [winner, setWinner] = useState(null)
  const [spinning, setSpinning] = useState(false)

  const options = raw.split('\n').map((s) => s.trim()).filter(Boolean)

  const spin = () => {
    if (options.length === 0) return
    setSpinning(true)
    setWinner(null)
    let ticks = 0
    const maxTicks = 20 + Math.floor(Math.random() * 10)
    const interval = setInterval(() => {
      setWinner(options[Math.floor(Math.random() * options.length)])
      ticks++
      if (ticks >= maxTicks) {
        clearInterval(interval)
        setSpinning(false)
      }
    }, 90)
  }

  return (
    <div className="space-y-4">
      <Panel label="Options (one per line)">
        <TextArea rows={6} value={raw} onChange={(e) => setRaw(e.target.value)} />
      </Panel>
      <Button onClick={spin} disabled={spinning || options.length === 0}>
        {spinning ? 'Spinning...' : 'Spin'}
      </Button>
      <Readout label="Result" value={winner || '\u2014'} mono={false} />
    </div>
  )
}
