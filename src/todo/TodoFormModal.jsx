import { useState } from 'react'
import { Panel, Input, TextArea, Select, Button } from '../components/ToolUI'
import { STATUSES } from './statuses'

export default function TodoFormModal({ initial, onClose, onSave }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [description, setDescription] = useState(initial?.description || '')
  const [status, setStatus] = useState(initial?.status || 'backlog')
  const [imageFile, setImageFile] = useState(null)
  const [removeImage, setRemoveImage] = useState(false)
  const [preview, setPreview] = useState(initial?.imageUrl || '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    setImageFile(f)
    setRemoveImage(false)
    setPreview(URL.createObjectURL(f))
  }

  const clearImage = () => {
    setImageFile(null)
    setRemoveImage(true)
    setPreview('')
  }

  const submit = async () => {
    if (!title.trim()) {
      setError('Title is required')
      return
    }
    setSaving(true)
    setError('')
    try {
      const formData = new FormData()
      formData.append('title', title.trim())
      formData.append('description', description)
      formData.append('status', status)
      if (imageFile) formData.append('image', imageFile)
      if (removeImage) formData.append('removeImage', 'true')
      await onSave(formData)
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
        <Panel label={initial ? 'Edit todo' : 'New todo'}>
          <div className="space-y-3">
            <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
            <TextArea rows={3} placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} />
            <Select value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </Select>

            <div>
              <input type="file" accept="image/*" onChange={onFile} className="font-mono text-xs text-[var(--text-hi)]" />
              {preview && (
                <div className="mt-2 flex items-center gap-3">
                  <img src={preview} alt="" className="h-16 w-16 rounded object-cover" />
                  <button type="button" onClick={clearImage} className="font-mono text-xs text-[var(--warn)] hover:underline">
                    Remove image
                  </button>
                </div>
              )}
            </div>

            {error && <p className="text-xs text-[var(--warn)]">{error}</p>}

            <div className="flex gap-2 pt-2">
              <Button onClick={submit} disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
              <Button variant="ghost" onClick={onClose}>Cancel</Button>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  )
}
