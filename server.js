import express from 'express'
import fs from 'fs'
import path from 'path'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())

// Absoluter Pfad zum /data Ordner im Backend
const dataPath = path.resolve('./data')

// --- Produkte laden ---
app.get('/api/produkte', (req, res) => {
  const file = fs.readFileSync(`${dataPath}/produkte.json`, 'utf8')
  res.json(JSON.parse(file))
})

// --- Produkt speichern (neu) ---
app.post('/api/produkte', (req, res) => {
  const file = JSON.parse(fs.readFileSync(`${dataPath}/produkte.json`, 'utf8'))
  file.push(req.body)
  fs.writeFileSync(`${dataPath}/produkte.json`, JSON.stringify(file, null, 2))
  res.json({ success: true })
})

// --- Produkt bearbeiten ---
app.put('/api/produkte/:id', (req, res) => {
  const id = Number(req.params.id)
  const file = JSON.parse(fs.readFileSync(`${dataPath}/produkte.json`, 'utf8'))
  const index = file.findIndex(p => p.id === id)

  if (index === -1) return res.status(404).json({ error: 'Not found' })

  file[index] = req.body
  fs.writeFileSync(`${dataPath}/produkte.json`, JSON.stringify(file, null, 2))
  res.json({ success: true })
})

// --- Kategorien laden ---
app.get('/api/kategorien', (req, res) => {
  const file = fs.readFileSync(`${dataPath}/kategorien.json`, 'utf8')
  res.json(JSON.parse(file))
})

// --- Kategorie speichern ---
app.post('/api/kategorien', (req, res) => {
  const file = JSON.parse(fs.readFileSync(`${dataPath}/kategorien.json`, 'utf8'))
  file.push(req.body)
  fs.writeFileSync(`${dataPath}/kategorien.json`, JSON.stringify(file, null, 2))
  res.json({ success: true })
})

// --- Kategorie bearbeiten ---
app.put('/api/kategorien/:id', (req, res) => {
  const id = Number(req.params.id)
  const file = JSON.parse(fs.readFileSync(`${dataPath}/kategorien.json`, 'utf8'))
  const index = file.findIndex(k => k.id === id)

  if (index === -1) return res.status(404).json({ error: 'Not found' })

  file[index] = req.body
  fs.writeFileSync(`${dataPath}/kategorien.json`, JSON.stringify(file, null, 2))
  res.json({ success: true })
})

// Render Port
const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Backend läuft auf Port ${PORT}`))
