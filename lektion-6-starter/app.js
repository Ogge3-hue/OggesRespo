require('dotenv').config()
const express = require('express')
const fs      = require('fs')
const path    = require('path')
const { encrypt, decrypt } = require('./utils/crypto')

const app = express()
app.use(express.json())

const DB_FILE = path.join(__dirname, 'db.json')

const { getSecrets } = require('./utils/vault')

// ─── Krypteringsnyckeln ──────────────────────────────────────────
// Hämtas från Vault i start() innan servern börjar ta emot anrop
let KEY

// ─── Hjälpfunktioner för JSON-databasen ─────────────────────────
function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'))
}
function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2))
}

// ════════════════════════════════════════════════════════════════
//  GET /customers — lista alla kunder
// ════════════════════════════════════════════════════════════════
app.get('/customers', (req, res) => {
  const db = readDB()

  const customers = db.customers.map(c => ({
    ...c,
    // TODO 3 — Dekryptera email och phone innan de returneras
    email: decrypt(c.email, KEY),
    phone: c.phone ? decrypt(c.phone, KEY) : null,
  }))

  res.json(customers)
})

// ════════════════════════════════════════════════════════════════
//  GET /customers/:id — hämta en specifik kund
// ════════════════════════════════════════════════════════════════
app.get('/customers/:id', (req, res) => {
  const db = readDB()
  const c  = db.customers.find(c => c.id === parseInt(req.params.id))

  if (!c) return res.status(404).json({ error: 'Kund hittades inte' })

  res.json({
    ...c,
    // TODO 4 — Dekryptera email och phone
    email: decrypt(c.email, KEY),
    phone: c.phone ? decrypt(c.phone, KEY) : null,
  })
})

// ════════════════════════════════════════════════════════════════
//  POST /customers — skapa ny kund
// ════════════════════════════════════════════════════════════════
app.post('/customers', (req, res) => {
  const { name, email, phone, address } = req.body

  if (!name || !email) {
    return res.status(400).json({ error: 'name och email krävs' })
  }

  const db = readDB()

  const newCustomer = {
    id: db.next_id++,
    name,
    // TODO 2 — Kryptera email och phone innan de sparas i databasen
    email: encrypt(email, KEY),
    phone: phone ? encrypt(phone, KEY) : null,
    address,
    created_at: new Date().toISOString(),
  }

  db.customers.push(newCustomer)
  writeDB(db)

  res.status(201).json({ id: newCustomer.id, message: 'Kund skapad' })
})

// ════════════════════════════════════════════════════════════════
//  DELETE /customers/:id — ta bort kund (GDPR)
// ════════════════════════════════════════════════════════════════
app.delete('/customers/:id', (req, res) => {
  const db  = readDB()
  const idx = db.customers.findIndex(c => c.id === parseInt(req.params.id))

  if (idx === -1) return res.status(404).json({ error: 'Kund hittades inte' })

  // TODO (Del 2 — GDPR): Räcker det att radera raden?
  // Fundera: Vad händer med backuper av db.json?
  //          Borde du anonymisera istället för att radera?
  //          (Se studentguiden, Tab 3)
  db.customers.splice(idx, 1)
  writeDB(db)

  res.json({ message: 'Kund raderad', id: parseInt(req.params.id) })
})

// ────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000

async function start() {
  // Hämta hemligheter från Vault (KV v2: secret/data/lektion6)
  const secrets = await getSecrets()
  KEY = secrets.encryption_key
  if (!KEY) throw new Error('encryption_key saknas i Vault (secret/lektion6)')
  console.log('🔑 Krypteringsnyckeln hämtad från Vault')

  app.listen(PORT, () => {
    console.log(`\nKundregistret kör på http://localhost:${PORT}`)
    console.log('\nTillgängliga endpoints:')
    console.log(`  GET    /customers        — lista alla kunder`)
    console.log(`  GET    /customers/:id    — hämta en kund`)
    console.log(`  POST   /customers        — skapa ny kund`)
    console.log(`  DELETE /customers/:id    — radera kund`)
    console.log('\nTesta: curl http://localhost:' + PORT + '/customers\n')
  })
}

start().catch(err => {
  console.error('Kunde inte hämta hemligheter från Vault:', err.message)
  process.exit(1)
})
