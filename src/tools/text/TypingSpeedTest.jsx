import { useState, useRef, useMemo } from 'react'
import { Panel, TextArea, Button, Readout } from '../../components/ToolUI'

const SENTENCES = [
  'The quick brown fox jumps over the lazy dog near the riverbank.',
  'Success is not final, failure is not fatal, it is the courage to continue that counts.',
  'Every great developer you know got there by solving problems they were unqualified to solve.',
  'The only way to do great work is to love what you do.',
  'Simplicity is the soul of efficiency, and clarity is the mark of mastery.',
  'A journey of a thousand miles begins with a single step forward.',
  'Code is like humor, when you have to explain it, it is bad.',
  'The best way to predict the future is to invent it yourself.',
]

function randomSentence(prev) {
  let s = SENTENCES[Math.floor(Math.random() * SENTENCES.length)]
  if (SENTENCES.length > 1) {
    while (s === prev) s = SENTENCES[Math.floor(Math.random() * SENTENCES.length)]
  }
  return s
}

const TIERS = [
  { max: 40, label: 'Developing', tone: 'low', message: "Everyone starts here — keep practicing a few minutes a day and your speed will climb fast." },
  { max: 60, label: 'Average', tone: 'mid', message: "Solid pace, and plenty for most office and daily typing tasks. A little more practice and you'll break into the fast tier." },
  { max: 80, label: 'Fast', tone: 'good', message: "Nice work — you're typing well above average." },
  { max: 100, label: 'Excellent', tone: 'good', message: "Exceptional — that puts you in the top 10% of typists." },
  { max: Infinity, label: 'Elite', tone: 'good', message: "Elite speed — professional transcriptionist territory. Outstanding." },
]

function getTier(wpm) {
  return TIERS.find((t) => wpm < t.max) || TIERS[TIERS.length - 1]
}

const TONE_STYLES = {
  low: 'border-[var(--warn)] bg-[var(--warn)]/10 text-[var(--warn)]',
  mid: 'border-[var(--pulse)] bg-[var(--pulse-dim)] text-[var(--pulse)]',
  good: 'border-[var(--ok)] bg-[var(--ok)]/10 text-[var(--ok)]',
}

export default function TypingSpeedTest() {
  const [target, setTarget] = useState(() => randomSentence(''))
  const [input, setInput] = useState('')
  const [startTime, setStartTime] = useState(null)
  const [result, setResult] = useState(null)
  const inputRef = useRef(null)

  const finished = input.length >= target.length

  const handleChange = (e) => {
    const value = e.target.value
    if (!startTime && value.length > 0) setStartTime(Date.now())
    if (value.length > target.length) return
    setInput(value)

    if (value.length === target.length) {
      const elapsedMs = Date.now() - (startTime || Date.now())
      const minutes = Math.max(elapsedMs / 60000, 1 / 60000)
      const words = target.trim().split(/\s+/).length
      const wpm = Math.round(words / minutes)
      let correctChars = 0
      for (let i = 0; i < target.length; i++) if (value[i] === target[i]) correctChars++
      const accuracy = Math.round((correctChars / target.length) * 100)
      setResult({ wpm, accuracy, seconds: (elapsedMs / 1000).toFixed(1) })
    }
  }

  const reset = () => {
    setTarget((prev) => randomSentence(prev))
    setInput('')
    setStartTime(null)
    setResult(null)
    inputRef.current?.focus()
  }

  const highlighted = useMemo(() => {
    return target.split('').map((ch, i) => {
      let cls = 'text-[var(--text-dim)]'
      if (i < input.length) cls = input[i] === ch ? 'text-[var(--ok)]' : 'bg-[var(--warn)]/30 text-[var(--warn)]'
      return <span key={i} className={cls}>{ch}</span>
    })
  }, [target, input])

  return (
    <div className="space-y-4">
      <Panel label="Type this sentence">
        <div className="font-mono text-base leading-relaxed">{highlighted}</div>
      </Panel>

      <Panel label={finished ? 'Done' : 'Your input'}>
        <TextArea
          ref={inputRef}
          rows={3}
          value={input}
          onChange={handleChange}
          disabled={finished}
          placeholder="Start typing to begin the timer..."
          autoFocus
        />
      </Panel>

      {result && (
        <>
          <div className="grid grid-cols-3 gap-3">
            <Readout label="WPM" value={result.wpm} />
            <Readout label="Accuracy" value={`${result.accuracy}%`} />
            <Readout label="Time" value={`${result.seconds}s`} />
          </div>

          {(() => {
            const tier = getTier(result.wpm)
            return (
              <Panel label="Rating">
                <span className={`inline-block rounded-lg border px-3 py-1 font-mono text-xs uppercase tracking-widest ${TONE_STYLES[tier.tone]}`}>
                  {tier.label} · {result.wpm} WPM
                </span>
                <p className="mt-3 text-sm text-[var(--text-mid)]">{tier.message}</p>
              </Panel>
            )
          })()}
        </>
      )}

      <Button variant="ghost" onClick={reset}>New sentence</Button>
    </div>
  )
}
