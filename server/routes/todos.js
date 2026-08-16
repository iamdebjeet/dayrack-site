import { Router } from 'express'
import multer from 'multer'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getDb } from '../db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const uploadsDir = path.join(__dirname, '..', 'uploads')
fs.mkdirSync(uploadsDir, { recursive: true })

export const STATUSES = ['backlog', 'pending', 'active', 'in_progress', 'done']

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) return cb(new Error('Only image files are allowed'))
    cb(null, true)
  },
})

function deleteImageFile(imageUrl) {
  if (!imageUrl) return
  const filePath = path.join(uploadsDir, path.basename(imageUrl))
  fs.unlink(filePath, () => {})
}

const router = Router()

router.get('/', async (req, res) => {
  const db = await getDb()
  res.json(db.data.todos)
})

router.post('/', upload.single('image'), async (req, res) => {
  const { title, description = '', status = 'backlog' } = req.body
  if (!title || !title.trim()) return res.status(400).json({ error: 'Title is required' })
  if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' })

  const db = await getDb()
  const now = new Date().toISOString()
  const todo = {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
    title: title.trim(),
    description,
    status,
    imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
    createdAt: now,
    updatedAt: now,
  }
  db.data.todos.push(todo)
  await db.write()
  res.status(201).json(todo)
})

router.patch('/:id', upload.single('image'), async (req, res) => {
  const db = await getDb()
  const todo = db.data.todos.find((t) => t.id === req.params.id)
  if (!todo) return res.status(404).json({ error: 'Todo not found' })

  const { title, description, status, removeImage } = req.body
  if (title !== undefined) {
    if (!title.trim()) return res.status(400).json({ error: 'Title cannot be empty' })
    todo.title = title.trim()
  }
  if (description !== undefined) todo.description = description
  if (status !== undefined) {
    if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' })
    todo.status = status
  }

  if (req.file) {
    deleteImageFile(todo.imageUrl)
    todo.imageUrl = `/uploads/${req.file.filename}`
  } else if (removeImage === 'true') {
    deleteImageFile(todo.imageUrl)
    todo.imageUrl = null
  }

  todo.updatedAt = new Date().toISOString()
  await db.write()
  res.json(todo)
})

router.delete('/:id', async (req, res) => {
  const db = await getDb()
  const idx = db.data.todos.findIndex((t) => t.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Todo not found' })
  const [removed] = db.data.todos.splice(idx, 1)
  deleteImageFile(removed.imageUrl)
  await db.write()
  res.status(204).end()
})

export default router
