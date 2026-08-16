import { useState, useMemo } from 'react'
import { Panel, TextArea, Readout } from '../../components/ToolUI'

export default function WordCounter() {
  const [text, setText] = useState('')

  const stats = useMemo(() => {
    const trimmed = text.trim()
    const words = trimmed ? trimmed.split(/\s+/).length : 0
    const chars = text.length
    const charsNoSpace = text.replace(/\s/g, '').length
    const sentences = trimmed ? (trimmed.match(/[.!?]+(\s|$)/g) || []).length || (trimmed ? 1 : 0) : 0
    const lines = text ? text.split(/\n/).length : 0
    const readingMinutes = Math.max(1, Math.round(words / 200))
    return { words, chars, charsNoSpace, sentences, lines, readingMinutes }
  }, [text])

  return (
    <div className="space-y-4">
      <Panel label="Input">
        <TextArea rows={8} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your text here..." />
      </Panel>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Readout label="Words" value={stats.words} />
        <Readout label="Characters" value={stats.chars} />
        <Readout label="No spaces" value={stats.charsNoSpace} />
        <Readout label="Sentences" value={stats.sentences} />
        <Readout label="Lines" value={stats.lines} />
        <Readout label="Read time" value={`${stats.readingMinutes} min`} />
      </div>
    </div>
  )
}
