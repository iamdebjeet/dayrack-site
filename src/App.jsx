import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import CategoryPage from './pages/CategoryPage'
import ToolPage from './pages/ToolPage'
import TodoPage from './todo/TodoPage'

export default function App() {
  return (
    <div className="grid-noise min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:categoryId" element={<CategoryPage />} />
        <Route path="/category/:categoryId/:toolId" element={<ToolPage />} />
        <Route path="/todo" element={<TodoPage />} />
      </Routes>
      <footer className="mx-auto max-w-6xl px-6 py-10 font-mono text-xs text-[var(--text-dim)]">
        Runs entirely in your browser \u00b7 no data leaves this page
      </footer>
    </div>
  )
}
