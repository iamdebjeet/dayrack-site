const BASE = '/api/todos'

async function parseErrorOr(res, fallback) {
  try {
    const body = await res.json()
    return body.error || fallback
  } catch {
    return fallback
  }
}

export async function listTodos() {
  const res = await fetch(BASE)
  if (!res.ok) throw new Error(await parseErrorOr(res, 'Failed to load todos'))
  return res.json()
}

export async function createTodo(formData) {
  const res = await fetch(BASE, { method: 'POST', body: formData })
  if (!res.ok) throw new Error(await parseErrorOr(res, 'Failed to create todo'))
  return res.json()
}

export async function updateTodo(id, formData) {
  const res = await fetch(`${BASE}/${id}`, { method: 'PATCH', body: formData })
  if (!res.ok) throw new Error(await parseErrorOr(res, 'Failed to update todo'))
  return res.json()
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error(await parseErrorOr(res, 'Failed to delete todo'))
}
