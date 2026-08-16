import { useState, useEffect } from 'react'
import { Panel, TextArea, Readout, CopyButton } from '../../components/ToolUI'

async function digest(algo, text) {
  const enc = new TextEncoder().encode(text)
  const buf = await crypto.subtle.digest(algo, enc)
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export default function HashGenerator() {
  const [input, setInput] = useState('Hello, world!')
  const [hashes, setHashes] = useState({ 'SHA-1': '', 'SHA-256': '', 'SHA-512': '' })

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const [sha1, sha256, sha512] = await Promise.all([
        digest('SHA-1', input),
        digest('SHA-256', input),
        digest('SHA-512', input),
      ])
      if (!cancelled) setHashes({ 'SHA-1': sha1, 'SHA-256': sha256, 'SHA-512': sha512 })
    })()
    return () => { cancelled = true }
  }, [input])

  return (
    <div className="space-y-4">
      <Panel label="Input">
        <TextArea rows={4} value={input} onChange={(e) => setInput(e.target.value)} />
      </Panel>
      {Object.entries(hashes).map(([algo, value]) => (
        <Panel key={algo} label={algo}>
          <div className="flex items-center justify-between gap-3">
            <div className="break-all font-mono text-xs text-[var(--text-hi)]">{value}</div>
            <CopyButton value={value} />
          </div>
        </Panel>
      ))}
    </div>
  )
}
