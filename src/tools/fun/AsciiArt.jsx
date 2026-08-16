import { useState, useMemo } from 'react'
import { Panel, Input, CopyButton } from '../../components/ToolUI'

// compact 5-row block font, uppercase letters, digits and a few symbols
const FONT = {
  A: [' ## ', '#  #', '####', '#  #', '#  #'],
  B: ['### ', '#  #', '### ', '#  #', '### '],
  C: [' ###', '#   ', '#   ', '#   ', ' ###'],
  D: ['### ', '#  #', '#  #', '#  #', '### '],
  E: ['####', '#   ', '### ', '#   ', '####'],
  F: ['####', '#   ', '### ', '#   ', '#   '],
  G: [' ###', '#   ', '# ##', '#  #', ' ###'],
  H: ['#  #', '#  #', '####', '#  #', '#  #'],
  I: ['###', ' # ', ' # ', ' # ', '###'],
  J: ['  ##', '   #', '   #', '#  #', ' ## '],
  K: ['#  #', '# # ', '##  ', '# # ', '#  #'],
  L: ['#   ', '#   ', '#   ', '#   ', '####'],
  M: ['#   #', '## ##', '# # #', '#   #', '#   #'],
  N: ['#  #', '## #', '# ##', '#  #', '#  #'],
  O: [' ## ', '#  #', '#  #', '#  #', ' ## '],
  P: ['### ', '#  #', '### ', '#   ', '#   '],
  Q: [' ## ', '#  #', '#  #', '# # ', ' ###'],
  R: ['### ', '#  #', '### ', '# # ', '#  #'],
  S: [' ###', '#   ', ' ## ', '   #', '### '],
  T: ['###', ' # ', ' # ', ' # ', ' # '],
  U: ['#  #', '#  #', '#  #', '#  #', ' ## '],
  V: ['#   #', '#   #', ' # # ', ' # # ', '  #  '],
  W: ['#   #', '#   #', '# # #', '## ##', '#   #'],
  X: ['#   #', ' # # ', '  #  ', ' # # ', '#   #'],
  Y: ['#   #', ' # # ', '  #  ', '  #  ', '  #  '],
  Z: ['####', '   #', '  # ', ' #  ', '####'],
  '0': [' ## ', '#  #', '#  #', '#  #', ' ## '],
  '1': [' # ', '## ', ' # ', ' # ', '###'],
  '2': ['### ', '   #', ' ## ', '#   ', '####'],
  '3': ['### ', '   #', ' ## ', '   #', '### '],
  '4': ['#  #', '#  #', '####', '   #', '   #'],
  '5': ['####', '#   ', '### ', '   #', '### '],
  '6': [' ###', '#   ', '### ', '#  #', ' ## '],
  '7': ['####', '   #', '  # ', ' #  ', ' #  '],
  '8': [' ## ', '#  #', ' ## ', '#  #', ' ## '],
  '9': [' ## ', '#  #', ' ###', '   #', ' ## '],
  '!': ['#', '#', '#', ' ', '#'],
  '?': [' ## ', '#  #', '  # ', '    ', '  # '],
  ' ': ['  ', '  ', '  ', '  ', '  '],
}

function render(text) {
  const chars = text.toUpperCase().split('').map((c) => FONT[c] || FONT[' '])
  const lines = ['', '', '', '', '']
  for (const glyph of chars) {
    for (let row = 0; row < 5; row++) lines[row] += (glyph[row] || '') + ' '
  }
  return lines.join('\n')
}

export default function AsciiArt() {
  const [text, setText] = useState('HI')
  const art = useMemo(() => render(text.slice(0, 12)), [text])

  return (
    <div className="space-y-4">
      <Panel label="Text (letters, numbers, up to 12 characters)">
        <Input value={text} onChange={(e) => setText(e.target.value)} maxLength={12} />
      </Panel>
      <Panel label="ASCII art">
        <div className="flex items-start justify-between gap-3">
          <pre className="overflow-auto font-mono text-sm leading-tight text-[var(--signal)]">{art}</pre>
          <CopyButton value={art} />
        </div>
      </Panel>
    </div>
  )
}
