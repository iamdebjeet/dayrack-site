import { useState, useMemo } from 'react'
import { Panel, TextArea, Button, CopyButton } from '../../components/ToolUI'

export default function Base64Tool() {
  const [mode, setMode] = useState('encode')
  const [input, setInput] = useState('Hello, world!')

  const output = useMemo(() => {
    try {
      if (mode === 'encode') return btoa(unescape(encodeURIComponent(input)))
      return decodeURIComponent(escape(atob(input)))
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
      <Panel label={mode === 'encode' ? 'Plain text' : 'Base64 text'}>
        <TextArea rows={5} value={input} onChange={(e) => setInput(e.target.value)} />
      </Panel>
      <Panel label={mode === 'encode' ? 'Base64 output' : 'Decoded output'}>
        <div className="flex items-start justify-between gap-3">
          <TextArea rows={5} readOnly value={output} />
          <CopyButton value={output} />
        </div>
      </Panel>
    </div>
  )
}
