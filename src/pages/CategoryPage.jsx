import { Link, useParams, Navigate } from 'react-router-dom'
import { getCategory } from '../data/categories'
import { FavoriteButton } from '../components/ToolUI'

export default function CategoryPage() {
  const { categoryId } = useParams()
  const category = getCategory(categoryId)

  if (!category) return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <Link to="/" className="font-mono text-xs text-[var(--text-dim)] hover:text-[var(--signal)]">
        \u2190 All categories
      </Link>

      <div className="mt-4 mb-10 flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] font-mono text-lg text-[var(--signal)]">
          {category.icon}
        </div>
        <div>
          <h1 className="font-display text-3xl tracking-tight">{category.name}</h1>
          <p className="mt-1 text-[var(--text-mid)]">{category.description}</p>
          <div className="mt-2 font-mono text-xs text-[var(--text-dim)]">
            {category.tools.length} tool{category.tools.length !== 1 ? 's' : ''} in this module
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {category.tools.map((tool, i) => (
          <Link
            key={tool.id}
            to={`/category/${category.id}/${tool.id}`}
            className="bracket group flex items-start gap-4 rounded-xl border border-[var(--line)] bg-[var(--bg-panel)] p-5 transition hover:border-[var(--signal)]/40"
          >
            <span className="font-mono text-xs text-[var(--text-dim)]">{String(i + 1).padStart(2, '0')}</span>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-base group-hover:text-[var(--signal)]">{tool.name}</h3>
              <p className="mt-1 text-sm text-[var(--text-mid)]">{tool.description}</p>
            </div>
            <FavoriteButton categoryId={category.id} toolId={tool.id} />
          </Link>
        ))}
      </div>
    </div>
  )
}
