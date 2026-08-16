import { useState, useEffect } from 'react'
import { Panel, TextArea, Button } from '../../components/ToolUI'

const KEY = 'toolbox_scratchpad'

export default function Scratchpad() {
  const [text, setText] = useState(() => localStorage.getItem(KEY) || '')
  const [savedAt, setSavedAt] = useState(null)

  useEffect(() => {
    const t = setTimeout(() => {
      localStorage.setItem(KEY, text)
      setSavedAt(new Date())
    }, 400)
    return () => clearTimeout(t)
  }, [text])

  return (
    <div className="space-y-4">
      <Panel label={savedAt ? `Saved to this browser \u00b7 ${savedAt.toLocaleTimeString()}` : 'Autosaves as you type'}>
        <TextArea rows={14} value={text} onChange={(e) => setText(e.target.value)} placeholder="Jot anything down..." />
      </Panel>
      <Button variant="ghost" onClick={() => setText('')}>Clear</Button>
    </div>
  )
}
