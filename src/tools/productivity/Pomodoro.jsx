import { useState, useEffect, useRef } from 'react'
import { Panel, Button, Readout } from '../../components/ToolUI'

const FOCUS = 25 * 60
const BREAK = 5 * 60

export default function Pomodoro() {
  const [mode, setMode] = useState('focus')
  const [seconds, setSeconds] = useState(FOCUS)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            const nextMode = mode === 'focus' ? 'break' : 'focus'
            if (mode === 'focus') setSessions((n) => n + 1)
            setMode(nextMode)
            return nextMode === 'focus' ? FOCUS : BREAK
          }
          return s - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, mode])

  const reset = () => {
    setRunning(false)
    setMode('focus')
    setSeconds(FOCUS)
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  return (
    <div className="space-y-4">
      <Panel label={mode === 'focus' ? 'Focus session' : 'Break'}>
        <div className="text-center font-mono text-6xl text-[var(--signal)]">{mm}:{ss}</div>
        <div className="mt-4 flex justify-center gap-3">
          <Button onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : 'Start'}</Button>
          <Button variant="ghost" onClick={reset}>Reset</Button>
        </div>
      </Panel>
      <Readout label="Completed focus sessions" value={sessions} />
    </div>
  )
}
