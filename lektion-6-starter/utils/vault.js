// ═══════════════════════════════════════════════════════════
//  BONUS — Hämta ENCRYPTION_KEY från Vault
// ═══════════════════════════════════════════════════════════
//
//  Kräver: npm install node-vault
//  Instruktioner:  Studentguiden → Tab 2
//
//  När du är klar:
//    1. Avkommentera koden nedan
//    2. I app.js, byt ut:
//         const KEY = process.env.ENCRYPTION_KEY
//       mot:
//         const { encryption_key: KEY } = await getSecrets()
//       (och gör start()-funktionen async)
// ═══════════════════════════════════════════════════════════

const vault = require('node-vault')

async function getSecrets() {
  const client = vault({
    apiVersion: 'v1',
    endpoint:   process.env.VAULT_ADDR  || 'http://127.0.0.1:8200',
    token:      process.env.VAULT_TOKEN,
  })

  // KV v2 — sökvägen innehåller alltid /data/ internt
  const result = await client.read('secret/data/lektion6')
  return result.data.data
  // Returnerar: { encryption_key: '...', db_password: '...', ... }
}

module.exports = { getSecrets }
