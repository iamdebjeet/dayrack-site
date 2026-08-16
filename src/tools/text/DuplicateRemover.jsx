import { useState, useMemo } from 'react'
import { Panel, TextArea, Button, CopyButton } from '../../components/ToolUI'

export default function DuplicateRemover() {
  const [text, setText] = useState('apple\nbanana\napple\ncherry\nbanana')
  const [sortResult, setSortResult] = useState(false)
  const [ignoreCase, setIgnoreCase] = useState(false)

  const result = useMemo(() => {
    const lines = text.split('\n')
    const seen = new Set()
    const out = []
    for (const line of lines) {
      const key = ignoreCase ? line.toLowerCase() : line
      if (!seen.has(key)) {
        seen.add(key)
        out.push(line)
      }
    }
    if (sortResult) out.sort((a, b) => a.localeCompare(b))
    return out.join('\n')
  }, [text, sortResult, ignoreCase])

  const removedCount = text.split('\n').length - (result ? result.split('\n').length : 0)

  return (
    <div className="space-y-4">
      <Panel label="Input">
        <TextArea rows={8} value={text} onChange={(e) => setText(e.target.value)} placeholder="One item per line..." />
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[var(--text-mid)]">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={sortResult} onChange={(e) => setSortResult(e.target.checked)} />
            Sort A→Z
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} />
            Ignore case
          </label>
          <span className="font-mono text-[var(--text-dim)]">{removedCount} duplicate line(s) removed</span>
        </div>
      </Panel>
      <Panel label="Result">
        <div className="flex items-start justify-between gap-3">
          <TextArea rows={8} readOnly value={result} />
          <CopyButton value={result} />
        </div>
      </Panel>
    </div>
  )
}
