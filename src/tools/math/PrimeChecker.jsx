import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

function isPrime(n) {
  if (n < 2) return false
  if (n % 2 === 0) return n === 2
  for (let i = 3; i * i <= n; i += 2) if (n % i === 0) return false
  return true
}

export default function PrimeChecker() {
  const [num, setNum] = useState(97)

  const n = Number(num)
  const prime = useMemo(() => Number.isInteger(n) && isPrime(n), [n])

  const nearby = useMemo(() => {
    if (!Number.isInteger(n)) return []
    const list = []
    let candidate = Math.max(2, n - 20)
    while (list.length < 10 && candidate < n + 200) {
      if (isPrime(candidate)) list.push(candidate)
      candidate++
    }
    return list
  }, [n])

  return (
    <div className="space-y-4">
      <Panel label="Number">
        <Input type="number" value={num} onChange={(e) => setNum(e.target.value)} className="w-40" />
      </Panel>
      <Readout label="Result" value={Number.isInteger(n) ? (prime ? 'Prime' : 'Not prime') : 'Enter an integer'} mono={false} />
      <Panel label="Nearby primes">
        <div className="flex flex-wrap gap-2 font-mono text-sm">
          {nearby.map((p) => (
            <span key={p} className={`rounded px-2 py-1 ${p === n ? 'bg-[var(--signal)] text-[#0a0a0a]' : 'bg-[var(--bg-raised)]'}`}>{p}</span>
          ))}
        </div>
      </Panel>
    </div>
  )
}
