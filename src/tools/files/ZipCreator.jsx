import { useState } from 'react'
import JSZip from 'jszip'
import { Panel, Input, Button } from '../../components/ToolUI'

function formatBytes(n) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / (1024 * 1024)).toFixed(2)} MB`
}

export default function ZipCreator() {
  const [files, setFiles] = useState([])
  const [zipName, setZipName] = useState('archive.zip')
  const [busy, setBusy] = useState(false)

  const onFiles = (e) => {
    setFiles(Array.from(e.target.files || []))
  }

  const remove = (idx) => setFiles(files.filter((_, i) => i !== idx))

  const totalSize = files.reduce((s, f) => s + f.size, 0)

  const createZip = async () => {
    if (files.length === 0) return
    setBusy(true)
    try {
      const zip = new JSZip()
      for (const f of files) zip.file(f.name, f)
      const content = await zip.generateAsync({ type: 'blob' })
      const link = document.createElement('a')
      link.download = zipName.endsWith('.zip') ? zipName : `${zipName}.zip`
      link.href = URL.createObjectURL(content)
      link.click()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-4">
      <Panel label="Select files">
        <input type="file" multiple onChange={onFiles} className="font-mono text-sm text-[var(--text-hi)]" />
        <p className="mt-2 text-xs text-[var(--text-dim)]">Everything is bundled locally in your browser — nothing is uploaded.</p>
      </Panel>

      {files.length > 0 && (
        <Panel label={`${files.length} file${files.length !== 1 ? 's' : ''} · ${formatBytes(totalSize)}`}>
          <ul className="space-y-2">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-2">
                <span className="truncate font-mono text-xs text-[var(--text-hi)]">{f.name}</span>
                <div className="flex items-center gap-3">
                  <span className="whitespace-nowrap font-mono text-[10px] text-[var(--text-dim)]">{formatBytes(f.size)}</span>
                  <button onClick={() => remove(i)} className="font-mono text-xs text-[var(--warn)] hover:underline">Remove</button>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <Panel label="Archive name">
        <div className="flex flex-wrap items-center gap-3">
          <Input value={zipName} onChange={(e) => setZipName(e.target.value)} className="w-56" />
          <Button onClick={createZip} disabled={files.length === 0 || busy}>{busy ? 'Zipping...' : 'Create .zip'}</Button>
        </div>
      </Panel>
    </div>
  )
}
