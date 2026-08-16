import { useState, useEffect } from 'react'
import { Panel, Input, TextArea, Button } from '../../components/ToolUI'

const KEY = 'toolbox_flashcards'

export default function FlashcardApp() {
  const [cards, setCards] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || []
    } catch {
      return []
    }
  })
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [studyMode, setStudyMode] = useState(false)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(cards))
  }, [cards])

  const addCard = () => {
    if (!front.trim() || !back.trim()) return
    setCards([...cards, { id: Date.now(), front, back }])
    setFront('')
    setBack('')
  }

  const removeCard = (id) => setCards(cards.filter((c) => c.id !== id))

  const startStudy = () => {
    setIndex(0)
    setFlipped(false)
    setStudyMode(true)
  }

  const next = () => {
    setFlipped(false)
    setIndex((i) => (i + 1) % cards.length)
  }
  const prev = () => {
    setFlipped(false)
    setIndex((i) => (i - 1 + cards.length) % cards.length)
  }

  if (studyMode && cards.length > 0) {
    const card = cards[index]
    return (
      <div className="space-y-4">
        <Panel label={`Card ${index + 1} of ${cards.length}`}>
          <button
            onClick={() => setFlipped(!flipped)}
            className="flex h-56 w-full items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg-raised)] p-6 text-center transition hover:border-[var(--pulse)]"
          >
            <span className="font-display text-xl text-[var(--text-hi)]">{flipped ? card.back : card.front}</span>
          </button>
          <p className="mt-2 text-center text-xs text-[var(--text-dim)]">Click the card to flip it</p>
        </Panel>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={prev}>← Previous</Button>
          <Button variant="ghost" onClick={next}>Next →</Button>
          <Button variant="ghost" onClick={() => setStudyMode(false)}>Exit study mode</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Panel label="Add a flashcard">
        <div className="space-y-2">
          <Input placeholder="Front (question)" value={front} onChange={(e) => setFront(e.target.value)} />
          <TextArea rows={2} placeholder="Back (answer)" value={back} onChange={(e) => setBack(e.target.value)} />
          <Button onClick={addCard}>Add card</Button>
        </div>
      </Panel>

      <Panel label={`${cards.length} card${cards.length !== 1 ? 's' : ''} · saved to this browser`}>
        {cards.length === 0 ? (
          <p className="text-sm text-[var(--text-dim)]">No cards yet — add one above.</p>
        ) : (
          <div className="space-y-2">
            {cards.map((c) => (
              <div key={c.id} className="flex items-center justify-between gap-3 rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-2">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm text-[var(--text-hi)]">{c.front}</div>
                  <div className="truncate text-xs text-[var(--text-dim)]">{c.back}</div>
                </div>
                <button onClick={() => removeCard(c.id)} className="font-mono text-xs text-[var(--warn)] hover:underline">Remove</button>
              </div>
            ))}
          </div>
        )}
        {cards.length > 0 && <Button className="mt-4" onClick={startStudy}>Start studying</Button>}
      </Panel>
    </div>
  )
}
