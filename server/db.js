import { JSONFilePreset } from 'lowdb/node'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, 'data.json')

let dbPromise

export function getDb() {
  if (!dbPromise) dbPromise = JSONFilePreset(dbPath, { todos: [] })
  return dbPromise
}
