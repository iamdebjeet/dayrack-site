import { useState } from 'react'
import { Panel, CopyButton, Readout } from '../../components/ToolUI'

function readAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error)
    reader.readAsArrayBuffer(file)
  })
}

async function digest(algo, buffer) {
  const buf = await crypto.subtle.digest(algo, buffer)
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export default function FileHashCalculator() {
  const [fileName, setFileName] = useState('')
  const [fileSize, setFileSize] = useState(0)
  const [hashes, setHashes] = useState(null)
  const [busy, setBusy] = useState(false)

  const onFile = async (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    setFileName(f.name)
    setFileSize(f.size)
    setHashes(null)
    setBusy(true)
    try {
      const buffer = await readAsArrayBuffer(f)
      const [sha1, sha256] = await Promise.all([
        digest('SHA-1', buffer),
        digest('SHA-256', buffer),
      ])
      setHashes({ 'SHA-1': sha1, 'SHA-256': sha256 })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-4">
      <Panel label="Choose a file">
        <input type="file" onChange={onFile} className="font-mono text-sm text-[var(--text-hi)]" />
        <p className="mt-2 text-xs text-[var(--text-dim)]">Read entirely in your browser — the file is never uploaded anywhere.</p>
        {fileName && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Readout label="File" value={fileName} mono={false} />
            <Readout label="Size" value={`${fileSize.toLocaleString()} bytes`} />
          </div>
        )}
      </Panel>

      {busy && <Panel label="Hashing...">Computing digest…</Panel>}

      {hashes && Object.entries(hashes).map(([algo, value]) => (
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
