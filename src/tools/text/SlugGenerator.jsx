import { useState, useMemo } from 'react'
import { Panel, Input, CopyButton } from '../../components/ToolUI'

export default function SlugGenerator() {
  const [text, setText] = useState('10 Tips for a Better Morning Routine!')
  const [separator, setSeparator] = useState('-')

  const slug = useMemo(() => {
    return text
      .toString()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/[\s-]+/g, separator)
      .replace(new RegExp(`^\\${separator}+|\\${separator}+$`, 'g'), '')
  }, [text, separator])

  return (
    <div className="space-y-4">
      <Panel label="Title">
        <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter a title or heading..." />
      </Panel>
      <Panel label="Separator">
        <div className="flex gap-2">
          {['-', '_'].map((s) => (
            <button
              key={s}
              onClick={() => setSeparator(s)}
              className={`rounded-lg border px-4 py-2 font-mono text-sm ${separator === s ? 'border-[var(--signal)] text-[var(--signal)]' : 'border-[var(--line)] text-[var(--text-mid)]'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </Panel>
      <Panel label="Slug">
        <div className="flex items-center justify-between gap-3">
          <div className="break-all font-mono text-sm text-[var(--signal)]">{slug || '\u2014'}</div>
          <CopyButton value={slug} />
        </div>
      </Panel>
    </div>
  )
}
