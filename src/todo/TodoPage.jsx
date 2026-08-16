import { useState, useEffect, useCallback } from 'react'
import { Button } from '../components/ToolUI'
import { STATUSES } from './statuses'
import { listTodos, createTodo, updateTodo, deleteTodo } from './api'
import TodoCard from './TodoCard'
import TodoFormModal from './TodoFormModal'

export default function TodoPage() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState(null) // null | 'new' | <todo object>

  const refresh = useCallback(async () => {
    try {
      const data = await listTodos()
      setTodos(data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const handleSave = async (formData) => {
    if (modal && modal !== 'new') {
      await updateTodo(modal.id, formData)
    } else {
      await createTodo(formData)
    }
    await refresh()
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this todo?')) return
    try {
      await deleteTodo(id)
      await refresh()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      const formData = new FormData()
      formData.append('status', status)
      await updateTodo(id, formData)
      await refresh()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-[var(--text-hi)]">Todo Board</h1>
          <p className="mt-1 text-sm text-[var(--text-mid)]">
            Backed by a local API + database — this is the one tool here that isn't purely client-side.
          </p>
        </div>
        <Button onClick={() => setModal('new')}>+ New todo</Button>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-[var(--warn)] bg-[var(--warn)]/10 px-4 py-3 text-sm text-[var(--warn)]">
          {error} — is the API server running? (<code>npm run server</code>)
        </div>
      )}

      {loading ? (
        <p className="text-sm text-[var(--text-dim)]">Loading...</p>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STATUSES.map((s) => {
            const items = todos.filter((t) => t.status === s.id)
            return (
              <div key={s.id} className="w-72 flex-shrink-0">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-[var(--text-dim)] uppercase">{s.label}</span>
                  <span className="font-mono text-[10px] text-[var(--text-dim)]">{items.length}</span>
                </div>
                <div className="space-y-3">
                  {items.map((todo) => (
                    <TodoCard
                      key={todo.id}
                      todo={todo}
                      onEdit={setModal}
                      onDelete={handleDelete}
                      onStatusChange={handleStatusChange}
                    />
                  ))}
                  {items.length === 0 && (
                    <div className="rounded-lg border border-dashed border-[var(--line)] p-4 text-center text-xs text-[var(--text-dim)]">
                      Empty
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {modal && (
        <TodoFormModal
          initial={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
