import { Link } from 'react-router-dom'
import { categories, totalToolCount, getCategory, getTool } from '../data/categories'
import { useFavorites } from '../hooks/useFavorites'
import { FavoriteButton } from '../components/ToolUI'

export default function Home() {
  const { favorites } = useFavorites()

  const favoriteTools = favorites
    .map((key) => {
      const [categoryId, toolId] = key.split('/')
      const category = getCategory(categoryId)
      const tool = category && getTool(categoryId, toolId)
      return tool ? { categoryId, categoryName: category.name, tool } : null
    })
    .filter(Boolean)

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <section className="mb-14">
        <div className="mb-3 font-mono text-xs tracking-widest text-[var(--signal)]">
          {String(totalToolCount).padStart(3, '0')} TOOLS \u00b7 {categories.length} MODULES \u00b7 ZERO SIGN-UP
        </div>
        <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          Every small tool you reach for<br />in a single day, in one deck.
        </h1>
        <p className="mt-4 max-w-xl text-[var(--text-mid)]">
          Formatters, converters, calculators and quick generators \u2014 organized into
          modules, running entirely in your browser. Pick a category to see what's inside.
        </p>
      </section>

      {favoriteTools.length > 0 && (
        <section className="mb-14">
          <h2 className="mb-4 font-mono text-xs tracking-widest text-[var(--text-dim)] uppercase">
            \u2665 Favorites
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteTools.map(({ categoryId, categoryName, tool }) => (
              <Link
                key={`${categoryId}/${tool.id}`}
                to={`/category/${categoryId}/${tool.id}`}
                className="bracket group flex items-start justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg-panel)] p-4 transition hover:border-[var(--warn)]/40"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">{categoryName}</div>
                  <h3 className="mt-0.5 truncate font-display text-base group-hover:text-[var(--warn)]">{tool.name}</h3>
                </div>
                <FavoriteButton categoryId={categoryId} toolId={tool.id} />
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, i) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="bracket group rounded-xl border border-[var(--line)] bg-[var(--bg-panel)] p-5 transition hover:border-[var(--signal)]/40"
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] font-mono text-sm text-[var(--signal)] group-hover:border-[var(--signal)]/50">
                {cat.icon}
              </div>
              <span className="font-mono text-[10px] tracking-widest text-[var(--text-dim)]">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h2 className="font-display text-lg">{cat.name}</h2>
            <p className="mt-1 text-sm text-[var(--text-mid)]">{cat.description}</p>
            <div className="mt-4 font-mono text-xs text-[var(--text-dim)]">
              {cat.tools.length} tool{cat.tools.length !== 1 ? 's' : ''}
            </div>
          </Link>
        ))}

        <Link
          to="/todo"
          className="bracket group rounded-xl border border-[var(--pulse)]/30 bg-[var(--bg-panel)] p-5 transition hover:border-[var(--pulse)]"
        >
          <div className="mb-4 flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--pulse)]/30 bg-[var(--bg-raised)] font-mono text-sm text-[var(--pulse)] group-hover:border-[var(--pulse)]/60">
              ☑
            </div>
            <span className="font-mono text-[10px] tracking-widest text-[var(--text-dim)]">
              {String(categories.length + 1).padStart(2, '0')}
            </span>
          </div>
          <h2 className="font-display text-lg">Todo Board</h2>
          <p className="mt-1 text-sm text-[var(--text-mid)]">
            Add, edit and track todos with images and status columns — the one tool backed by a server.
          </p>
          <div className="mt-4 font-mono text-xs text-[var(--pulse)]">live · backend-powered</div>
        </Link>
      </div>
    </div>
  )
}
