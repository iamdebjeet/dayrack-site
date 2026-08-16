import { useState, useRef } from 'react'
import { Panel, Button } from '../../components/ToolUI'

export default function Stopwatch() {
  const [ms, setMs] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState([])
  const intervalRef = useRef(null)
  const startRef = useRef(0)

  const start = () => {
    startRef.current = Date.now() - ms
    intervalRef.current = setInterval(() => setMs(Date.now() - startRef.current), 30)
    setRunning(true)
  }
  const stop = () => {
    clearInterval(intervalRef.current)
    setRunning(false)
  }
  const reset = () => {
    clearInterval(intervalRef.current)
    setRunning(false)
    setMs(0)
    setLaps([])
  }
  const lap = () => setLaps((l) => [ms, ...l])

  const format = (v) => {
    const m = Math.floor(v / 60000)
    const s = Math.floor((v % 60000) / 1000)
    const cs = Math.floor((v % 1000) / 10)
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`
  }

  return (
    <div className="space-y-4">
      <Panel>
        <div className="text-center font-mono text-6xl text-[var(--signal)]">{format(ms)}</div>
        <div className="mt-4 flex justify-center gap-3">
          {!running ? <Button onClick={start}>Start</Button> : <Button onClick={stop}>Stop</Button>}
          <Button variant="ghost" onClick={lap} disabled={!running}>Lap</Button>
          <Button variant="ghost" onClick={reset}>Reset</Button>
        </div>
      </Panel>
      {laps.length > 0 && (
        <Panel label="Laps">
          <div className="max-h-48 space-y-1 overflow-auto font-mono text-sm">
            {laps.map((l, i) => (
              <div key={i} className="flex justify-between text-[var(--text-mid)]">
                <span>Lap {laps.length - i}</span><span>{format(l)}</span>
              </div>
            ))}
          </div>
        </Panel>
      )}
    </div>
  )
}
