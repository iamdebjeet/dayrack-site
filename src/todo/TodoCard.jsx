import { Select } from '../components/ToolUI'
import { STATUSES } from './statuses'

export default function TodoCard({ todo, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="rounded-lg border border-[var(--line)] bg-[var(--bg-raised)] p-3">
      {todo.imageUrl && (
        <img src={todo.imageUrl} alt="" className="mb-2 h-28 w-full rounded object-cover" />
      )}
      <div className="font-display text-sm text-[var(--text-hi)]">{todo.title}</div>
      {todo.description && (
        <p className="mt-1 line-clamp-3 text-xs text-[var(--text-mid)]">{todo.description}</p>
      )}

      <Select
        value={todo.status}
        onChange={(e) => onStatusChange(todo.id, e.target.value)}
        className="mt-3 py-1.5 text-xs"
      >
        {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
      </Select>

      <div className="mt-2 flex gap-3 font-mono text-[10px] uppercase tracking-widest">
        <button onClick={() => onEdit(todo)} className="text-[var(--pulse)] hover:underline">Edit</button>
        <button onClick={() => onDelete(todo.id)} className="text-[var(--warn)] hover:underline">Delete</button>
      </div>
    </div>
  )
}
