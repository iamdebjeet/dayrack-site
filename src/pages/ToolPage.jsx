import { Link, useParams, Navigate } from 'react-router-dom'
import { getCategory, getTool } from '../data/categories'
import { toolComponents } from '../tools'
import { FavoriteButton } from '../components/ToolUI'

export default function ToolPage() {
  const { categoryId, toolId } = useParams()
  const category = getCategory(categoryId)
  const tool = category && getTool(categoryId, toolId)
  const ToolComponent = tool && toolComponents[tool.id]

  if (!category || !tool || !ToolComponent) return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-dim)]">
        <Link to="/" className="hover:text-[var(--signal)]">All categories</Link>
        <span>/</span>
        <Link to={`/category/${category.id}`} className="hover:text-[var(--signal)]">{category.name}</Link>
        <span>/</span>
        <span className="text-[var(--text-mid)]">{tool.name}</span>
      </div>

      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl tracking-tight sm:text-3xl">{tool.name}</h1>
          <p className="mt-1 text-[var(--text-mid)]">{tool.description}</p>
        </div>
        <FavoriteButton categoryId={category.id} toolId={tool.id} />
      </div>

      <ToolComponent />
    </div>
  )
}
