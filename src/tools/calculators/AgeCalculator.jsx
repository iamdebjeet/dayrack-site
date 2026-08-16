import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('2000-01-01')

  const result = useMemo(() => {
    const birth = new Date(birthDate)
    const now = new Date()
    if (Number.isNaN(birth.getTime()) || birth > now) return null

    let years = now.getFullYear() - birth.getFullYear()
    let months = now.getMonth() - birth.getMonth()
    let days = now.getDate() - birth.getDate()

    if (days < 0) {
      months -= 1
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0)
      days += prevMonth.getDate()
    }
    if (months < 0) {
      years -= 1
      months += 12
    }

    const totalDays = Math.floor((now - birth) / (1000 * 60 * 60 * 24))
    return { years, months, days, totalDays }
  }, [birthDate])

  return (
    <div className="space-y-4">
      <Panel label="Date of birth">
        <Input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="w-56" />
      </Panel>
      {result ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Readout label="Years" value={result.years} />
          <Readout label="Months" value={result.months} />
          <Readout label="Days" value={result.days} />
          <Readout label="Total days lived" value={result.totalDays} />
        </div>
      ) : (
        <Panel label="Result"><div className="text-[var(--warn)] font-mono text-sm">Enter a valid past date</div></Panel>
      )}
    </div>
  )
}
