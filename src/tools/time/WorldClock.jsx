import { useState, useEffect } from 'react'
import { Panel } from '../../components/ToolUI'

const ZONES = [
  { label: 'New York', tz: 'America/New_York' },
  { label: 'London', tz: 'Europe/London' },
  { label: 'Dubai', tz: 'Asia/Dubai' },
  { label: 'Kolkata', tz: 'Asia/Kolkata' },
  { label: 'Singapore', tz: 'Asia/Singapore' },
  { label: 'Tokyo', tz: 'Asia/Tokyo' },
  { label: 'Sydney', tz: 'Australia/Sydney' },
]

export default function WorldClock() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {ZONES.map((z) => (
        <Panel key={z.tz} label={z.label}>
          <div className="font-mono text-2xl text-[var(--signal)]">
            {now.toLocaleTimeString('en-US', { timeZone: z.tz, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
          <div className="text-xs text-[var(--text-dim)]">
            {now.toLocaleDateString('en-US', { timeZone: z.tz, weekday: 'short', month: 'short', day: 'numeric' })}
          </div>
        </Panel>
      ))}
    </div>
  )
}
