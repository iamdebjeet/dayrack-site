import { useState, useMemo } from 'react'
import { Panel, TextArea, Button, CopyButton } from '../../components/ToolUI'

export default function UrlEncoder() {
  const [mode, setMode] = useState('encode')
  const [input, setInput] = useState('https://example.com/search?q=hello world&lang=en')

  const output = useMemo(() => {
    try {
      return mode === 'encode' ? encodeURIComponent(input) : decodeURIComponent(input)
    } catch {
      return 'Invalid input for this operation'
    }
  }, [input, mode])

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button variant={mode === 'encode' ? 'primary' : 'ghost'} onClick={() => setMode('encode')}>Encode</Button>
        <Button variant={mode === 'decode' ? 'primary' : 'ghost'} onClick={() => setMode('decode')}>Decode</Button>
      </div>
      <Panel label="Input">
        <TextArea rows={4} value={input} onChange={(e) => setInput(e.target.value)} />
      </Panel>
      <Panel label="Result">
        <div className="flex items-start justify-between gap-3">
          <TextArea rows={4} readOnly value={output} />
          <CopyButton value={output} />
        </div>
      </Panel>
    </div>
  )
}
