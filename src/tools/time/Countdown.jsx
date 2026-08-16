import { useState, useEffect, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

export default function Countdown() {
  const [target, setTarget] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() + 7)
    return d.toISOString().slice(0, 16)
  })
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const remaining = useMemo(() => {
    const targetDate = new Date(target)
    const diff = targetDate.getTime() - now.getTime()
    if (Number.isNaN(diff)) return null
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    return { days, hours, minutes, seconds, done: false }
  }, [target, now])

  return (
    <div className="space-y-4">
      <Panel label="Count down to">
        <Input type="datetime-local" value={target} onChange={(e) => setTarget(e.target.value)} className="w-64" />
      </Panel>
      {remaining && (
        remaining.done ? (
          <Panel label="Result"><div className="font-display text-2xl text-[var(--signal)]">Time's up</div></Panel>
        ) : (
          <div className="grid grid-cols-4 gap-3">
            <Readout label="Days" value={remaining.days} />
            <Readout label="Hours" value={remaining.hours} />
            <Readout label="Minutes" value={remaining.minutes} />
            <Readout label="Seconds" value={remaining.seconds} />
          </div>
        )
      )}
    </div>
  )
}
