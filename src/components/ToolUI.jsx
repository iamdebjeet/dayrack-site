import { useState } from 'react'
import { useFavorites } from '../hooks/useFavorites'

// Tailwind emits `w-full` after numeric width utilities (w-16, w-24, ...) in the
// generated stylesheet, so it always wins the cascade regardless of class order in
// JSX. Only fall back to full width when the caller hasn't already asked for a
// specific width, so a passed-in `w-*` class actually takes effect.
function widthClass(className = '') {
  return /(^|\s)w-/.test(className) ? className : `w-full ${className}`
}

export function Panel({ label, children, className = '' }) {
  return (
    <div className={`rounded-xl border border-[var(--line)] bg-[var(--bg-panel)] p-5 ${className}`}>
      {label && (
        <div className="mb-3 font-mono text-[11px] tracking-widest text-[var(--text-dim)] uppercase">
          {label}
        </div>
      )}
      {children}
    </div>
  )
}

export function TextArea({ className, ...props }) {
  return (
    <textarea
      {...props}
      className={`${widthClass(className)} rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] p-3 font-mono text-sm text-[var(--text-hi)] placeholder-[var(--text-dim)] outline-none focus:border-[var(--pulse)]`}
    />
  )
}

export function Input({ className, ...props }) {
  return (
    <input
      {...props}
      className={`${widthClass(className)} rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-2 font-mono text-sm text-[var(--text-hi)] placeholder-[var(--text-dim)] outline-none focus:border-[var(--pulse)]`}
    />
  )
}

export function Select({ className, ...props }) {
  return (
    <select
      {...props}
      className={`${widthClass(className)} rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-2 font-mono text-sm text-[var(--text-hi)] outline-none focus:border-[var(--pulse)]`}
    />
  )
}

export function Button({ variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'bg-[var(--signal)] text-[#0a0a0a] hover:brightness-110',
    ghost: 'border border-[var(--line)] text-[var(--text-hi)] hover:border-[var(--pulse)]',
  }
  return (
    <button
      {...props}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition ${styles[variant]} ${className}`}
    />
  )
}

export function Readout({ label, value, mono = true }) {
  return (
    <div className="rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-2">
      <div className="font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">{label}</div>
      <div className={`mt-0.5 text-lg text-[var(--text-hi)] ${mono ? 'font-mono' : 'font-display'}`}>{value}</div>
    </div>
  )
}

export function FavoriteButton({ categoryId, toolId, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(categoryId, toolId)
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(categoryId, toolId)
      }}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      aria-pressed={active}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-base transition ${
        active
          ? 'border-[var(--warn)]/50 bg-[var(--warn)]/10 text-[var(--warn)]'
          : 'border-[var(--line)] text-[var(--text-dim)] hover:border-[var(--warn)]/50 hover:text-[var(--warn)]'
      } ${className}`}
    >
      {active ? '♥' : '♡'}
    </button>
  )
}

export function CopyButton({ value, label = 'Copy' }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      variant="ghost"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(String(value ?? ''))
          setCopied(true)
          setTimeout(() => setCopied(false), 1200)
        } catch {
          /* clipboard unavailable, ignore */
        }
      }}
    >
      {copied ? 'Copied' : label}
    </Button>
  )
}
