import { useState, useEffect, useCallback } from 'react'

const KEY = 'toolbox_favorites'
const EVENT = 'toolbox:favorites-changed'

export function favoriteKey(categoryId, toolId) {
  return `${categoryId}/${toolId}`
}

function readFavorites() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

function writeFavorites(favorites) {
  localStorage.setItem(KEY, JSON.stringify(favorites))
  window.dispatchEvent(new CustomEvent(EVENT))
}

// Reads/writes localStorage directly (not React state) so every mounted instance
// of this hook — heart buttons on the category page, the tool page, the home
// favorites section — stays in sync the moment any one of them toggles a favorite.
export function useFavorites() {
  const [favorites, setFavorites] = useState(readFavorites)

  useEffect(() => {
    const onChange = () => setFavorites(readFavorites())
    window.addEventListener(EVENT, onChange)
    window.addEventListener('storage', onChange)
    return () => {
      window.removeEventListener(EVENT, onChange)
      window.removeEventListener('storage', onChange)
    }
  }, [])

  const isFavorite = useCallback(
    (categoryId, toolId) => favorites.includes(favoriteKey(categoryId, toolId)),
    [favorites],
  )

  const toggleFavorite = useCallback((categoryId, toolId) => {
    const key = favoriteKey(categoryId, toolId)
    const current = readFavorites()
    const next = current.includes(key) ? current.filter((k) => k !== key) : [...current, key]
    writeFavorites(next)
  }, [])

  return { favorites, isFavorite, toggleFavorite }
}
