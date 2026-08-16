import { useState, useMemo } from 'react'
import { Panel, Input, Button, CopyButton } from '../../components/ToolUI'

const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
}

function generate(length, opts) {
  let pool = ''
  Object.keys(opts).forEach((k) => { if (opts[k]) pool += SETS[k] })
  if (!pool) return ''
  const arr = new Uint32Array(length)
  crypto.getRandomValues(arr)
  return Array.from(arr, (n) => pool[n % pool.length]).join('')
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [opts, setOpts] = useState({ lower: true, upper: true, numbers: true, symbols: true })
  const [password, setPassword] = useState(() => generate(16, { lower: true, upper: true, numbers: true, symbols: true }))

  const toggle = (key) => setOpts((o) => ({ ...o, [key]: !o[key] }))
  const regenerate = () => setPassword(generate(Number(length), opts))

  return (
    <div className="space-y-4">
      <Panel label="Password">
        <div className="flex items-center justify-between gap-3">
          <div className="break-all font-mono text-lg text-[var(--signal)]">{password || 'Select at least one character set'}</div>
          <CopyButton value={password} />
        </div>
      </Panel>
      <Panel label={`Length: ${length}`}>
        <input type="range" min={6} max={64} value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-full accent-[var(--signal)]" />
      </Panel>
      <Panel label="Include">
        <div className="grid grid-cols-2 gap-2 text-sm text-[var(--text-mid)]">
          {Object.keys(SETS).map((k) => (
            <label key={k} className="flex items-center gap-2 capitalize">
              <input type="checkbox" checked={opts[k]} onChange={() => toggle(k)} />
              {k}
            </label>
          ))}
        </div>
      </Panel>
      <Button onClick={regenerate}>Generate new password</Button>
    </div>
  )
}
