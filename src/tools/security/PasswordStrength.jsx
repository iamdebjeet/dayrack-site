import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

function scorePassword(pw) {
  if (!pw) return { score: 0, label: 'Empty', checks: [] }
  const checks = [
    { label: 'At least 8 characters', pass: pw.length >= 8 },
    { label: 'At least 12 characters', pass: pw.length >= 12 },
    { label: 'Contains lowercase', pass: /[a-z]/.test(pw) },
    { label: 'Contains uppercase', pass: /[A-Z]/.test(pw) },
    { label: 'Contains a number', pass: /[0-9]/.test(pw) },
    { label: 'Contains a symbol', pass: /[^a-zA-Z0-9]/.test(pw) },
  ]
  const score = checks.filter((c) => c.pass).length
  const labels = ['Very weak', 'Very weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very strong']
  return { score, label: labels[score], checks }
}

export default function PasswordStrength() {
  const [pw, setPw] = useState('')
  const { score, label, checks } = useMemo(() => scorePassword(pw), [pw])

  const barColor = score <= 2 ? 'var(--warn)' : score <= 4 ? 'var(--signal)' : 'var(--ok)'

  return (
    <div className="space-y-4">
      <Panel label="Password">
        <Input type="text" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Type a password to check..." />
      </Panel>
      <Panel label="Strength">
        <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-raised)]">
          <div className="h-full transition-all" style={{ width: `${(score / 6) * 100}%`, background: barColor }} />
        </div>
        <div className="font-display text-lg" style={{ color: barColor }}>{label}</div>
      </Panel>
      <Panel label="Checklist">
        <div className="space-y-1 text-sm">
          {checks.map((c) => (
            <div key={c.label} className={c.pass ? 'text-[var(--ok)]' : 'text-[var(--text-dim)]'}>
              {c.pass ? '\u2713' : '\u2022'} {c.label}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}
