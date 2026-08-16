import { useState } from 'react'
import { Panel, TextArea, Button, CopyButton } from '../../components/ToolUI'

export default function JsonFormatter() {
  const [input, setInput] = useState('{"name":"toolbox","tools":42,"active":true}')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  const run = (mode) => {
    try {
      const parsed = JSON.parse(input)
      setOutput(mode === 'minify' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2))
      setError('')
    } catch (e) {
      setError(e.message)
      setOutput('')
    }
  }

  return (
    <div className="space-y-4">
      <Panel label="Input">
        <TextArea rows={8} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste JSON here..." />
        <div className="mt-3 flex gap-2">
          <Button onClick={() => run('pretty')}>Format</Button>
          <Button variant="ghost" onClick={() => run('minify')}>Minify</Button>
        </div>
      </Panel>
      {error && (
        <Panel label="Error" className="border-[var(--warn)]">
          <div className="font-mono text-sm text-[var(--warn)]">{error}</div>
        </Panel>
      )}
      {output && (
        <Panel label="Result">
          <div className="flex items-start justify-between gap-3">
            <TextArea rows={10} readOnly value={output} />
            <CopyButton value={output} />
          </div>
        </Panel>
      )}
    </div>
  )
}
