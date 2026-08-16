import { useState, useMemo } from 'react'
import { Panel, TextArea, Button, CopyButton } from '../../components/ToolUI'

function toTitleCase(s) {
  return s.replace(/\w\S*/g, (t) => t[0].toUpperCase() + t.slice(1).toLowerCase())
}
function toCamelCase(s) {
  const words = s.trim().split(/[\s_-]+/).filter(Boolean)
  return words
    .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join('')
}
function toSnakeCase(s) {
  return s.trim().split(/[\s_-]+/).filter(Boolean).map((w) => w.toLowerCase()).join('_')
}

export default function CaseConverter() {
  const [text, setText] = useState('Turn this into whichever case you need')

  const outputs = useMemo(
    () => [
      { label: 'UPPERCASE', value: text.toUpperCase() },
      { label: 'lowercase', value: text.toLowerCase() },
      { label: 'Title Case', value: toTitleCase(text) },
      { label: 'camelCase', value: toCamelCase(text) },
      { label: 'snake_case', value: toSnakeCase(text) },
    ],
    [text]
  )

  return (
    <div className="space-y-4">
      <Panel label="Input">
        <TextArea rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste text..." />
      </Panel>
      <div className="grid gap-3 sm:grid-cols-2">
        {outputs.map((o) => (
          <Panel key={o.label} label={o.label}>
            <div className="flex items-center justify-between gap-3">
              <div className="break-all font-mono text-sm text-[var(--text-hi)]">{o.value || '\u2014'}</div>
              <CopyButton value={o.value} />
            </div>
          </Panel>
        ))}
      </div>
    </div>
  )
}
