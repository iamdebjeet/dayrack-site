import { useState, useMemo } from 'react'
import { Panel, TextArea } from '../../components/ToolUI'

// simple line-based LCS diff, enough for everyday comparisons
function diffLines(a, b) {
  const linesA = a.split('\n')
  const linesB = b.split('\n')
  const m = linesA.length
  const n = linesB.length
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] = linesA[i] === linesB[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const result = []
  let i = 0, j = 0
  while (i < m && j < n) {
    if (linesA[i] === linesB[j]) {
      result.push({ type: 'same', text: linesA[i] })
      i++; j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      result.push({ type: 'removed', text: linesA[i] })
      i++
    } else {
      result.push({ type: 'added', text: linesB[j] })
      j++
    }
  }
  while (i < m) result.push({ type: 'removed', text: linesA[i++] })
  while (j < n) result.push({ type: 'added', text: linesB[j++] })
  return result
}

export default function TextDiff() {
  const [a, setA] = useState('Hello world\nThis line stays\nOld line here')
  const [b, setB] = useState('Hello there\nThis line stays\nNew line here')

  const diff = useMemo(() => diffLines(a, b), [a, b])

  const style = {
    same: 'text-[var(--text-mid)]',
    removed: 'text-[var(--warn)] bg-[#ff6b6b14]',
    added: 'text-[var(--ok)] bg-[#6fdc9e14]',
  }
  const prefix = { same: '  ', removed: '- ', added: '+ ' }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Panel label="Original">
          <TextArea rows={8} value={a} onChange={(e) => setA(e.target.value)} />
        </Panel>
        <Panel label="Changed">
          <TextArea rows={8} value={b} onChange={(e) => setB(e.target.value)} />
        </Panel>
      </div>
      <Panel label="Result">
        <div className="max-h-96 overflow-auto font-mono text-sm">
          {diff.map((d, idx) => (
            <div key={idx} className={`whitespace-pre-wrap px-2 py-0.5 ${style[d.type]}`}>
              {prefix[d.type]}{d.text || ' '}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}
