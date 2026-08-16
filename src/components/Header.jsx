import { Link } from 'react-router-dom'
import { totalToolCount, categories } from '../data/categories'

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg-deep)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--signal)]/40 bg-[var(--signal)]/10 font-mono text-sm text-[var(--signal)]">
            &gt;_
          </div>
          <div>
            <div className="font-display text-lg leading-none tracking-tight">DAYRACK</div>
            <div className="font-mono text-[10px] tracking-widest text-[var(--text-dim)]">DAILY UTILITY DECK</div>
          </div>
        </Link>
        <div className="hidden items-center gap-6 font-mono text-xs text-[var(--text-dim)] sm:flex">
          <span>{categories.length} CATEGORIES</span>
          <span className="text-[var(--line)]">|</span>
          <span className="animate-blink text-[var(--signal)]">\u25CF</span>
          <span>{totalToolCount} TOOLS ONLINE</span>
        </div>
      </div>
    </header>
  )
}
