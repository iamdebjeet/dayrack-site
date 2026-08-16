import { useState, useMemo } from 'react'
import { Panel, Input, Button, Readout } from '../../components/ToolUI'

export default function TimestampConverter() {
  const [unixInput, setUnixInput] = useState(String(Math.floor(Date.now() / 1000)))
  const [dateInput, setDateInput] = useState(new Date().toISOString().slice(0, 16))

  const fromUnix = useMemo(() => {
    const n = Number(unixInput)
    if (Number.isNaN(n)) return null
    const ms = String(n).length > 10 ? n : n * 1000
    const d = new Date(ms)
    return Number.isNaN(d.getTime()) ? null : d
  }, [unixInput])

  const fromDate = useMemo(() => {
    const d = new Date(dateInput)
    return Number.isNaN(d.getTime()) ? null : d
  }, [dateInput])

  return (
    <div className="space-y-4">
      <Panel label="Unix timestamp \u2192 date">
        <div className="flex flex-wrap items-center gap-3">
          <Input value={unixInput} onChange={(e) => setUnixInput(e.target.value)} className="w-48" />
          <Button variant="ghost" onClick={() => setUnixInput(String(Math.floor(Date.now() / 1000)))}>Use now</Button>
        </div>
        <div className="mt-3">
          <Readout label="Result" value={fromUnix ? fromUnix.toString() : 'Invalid timestamp'} mono={false} />
        </div>
      </Panel>
      <Panel label="Date \u2192 Unix timestamp">
        <Input type="datetime-local" value={dateInput} onChange={(e) => setDateInput(e.target.value)} className="w-64" />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Readout label="Seconds" value={fromDate ? Math.floor(fromDate.getTime() / 1000) : '\u2014'} />
          <Readout label="Milliseconds" value={fromDate ? fromDate.getTime() : '\u2014'} />
        </div>
      </Panel>
    </div>
  )
}
