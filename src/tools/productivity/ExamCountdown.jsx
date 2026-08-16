import { useState, useEffect } from 'react'
import { Panel, Input, Button } from '../../components/ToolUI'

const KEY = 'toolbox_exam_countdown'

function remainingParts(target, now) {
  const diff = new Date(target).getTime() - now.getTime()
  if (Number.isNaN(diff)) return null
  if (diff <= 0) return { done: true }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  return { done: false, days, hours, minutes }
}

export default function ExamCountdown() {
  const [exams, setExams] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || []
    } catch {
      return []
    }
  })
  const [name, setName] = useState('')
  const [date, setDate] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() + 30)
    return d.toISOString().slice(0, 16)
  })
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(exams))
  }, [exams])

  const addExam = () => {
    if (!name.trim() || !date) return
    setExams([...exams, { id: Date.now(), name, date }])
    setName('')
  }

  const removeExam = (id) => setExams(exams.filter((e) => e.id !== id))

  const sorted = [...exams].sort((a, b) => new Date(a.date) - new Date(b.date))

  return (
    <div className="space-y-4">
      <Panel label="Add an exam">
        <div className="flex flex-wrap items-end gap-3">
          <Input placeholder="Exam name" value={name} onChange={(e) => setName(e.target.value)} className="min-w-[10rem] flex-1" />
          <Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} className="w-56" />
          <Button onClick={addExam}>Add</Button>
        </div>
      </Panel>

      <Panel label={`${sorted.length} exam${sorted.length !== 1 ? 's' : ''} · saved to this browser, sorted by soonest`}>
        {sorted.length === 0 ? (
          <p className="text-sm text-[var(--text-dim)]">No exams saved yet.</p>
        ) : (
          <div className="space-y-3">
            {sorted.map((exam) => {
              const r = remainingParts(exam.date, now)
              return (
                <div key={exam.id} className="rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-display text-base text-[var(--text-hi)]">{exam.name}</div>
                      <div className="mt-0.5 font-mono text-xs text-[var(--text-dim)]">{new Date(exam.date).toLocaleString()}</div>
                    </div>
                    <button onClick={() => removeExam(exam.id)} className="font-mono text-xs text-[var(--warn)] hover:underline">Remove</button>
                  </div>
                  <div className="mt-3 font-mono text-sm text-[var(--signal)]">
                    {!r ? '—' : r.done ? 'Happening now / passed' : `${r.days}d ${r.hours}h ${r.minutes}m remaining`}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </Panel>
    </div>
  )
}
