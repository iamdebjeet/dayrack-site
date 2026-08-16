import express from 'express'
import cors from 'cors'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import multer from 'multer'
import todosRouter from './routes/todos.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 5174

app.use(cors())
app.use(express.json())
app.get('/', (req, res) => res.json({ status: 'ok', service: 'dayrack-api' }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use('/api/todos', todosRouter)

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  res.status(err instanceof multer.MulterError ? 400 : 500).json({ error: err.message })
})

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`)
})
