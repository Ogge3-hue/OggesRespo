const crypto = require('crypto')

const key = crypto.randomBytes(32).toString('hex')

console.log('\n═══════════════════════════════════════════════════')
console.log('  Din krypteringsnyckel (AES-256 = 32 bytes, hex):')
console.log('═══════════════════════════════════════════════════')
console.log(key)
console.log('\nKopiera raden nedan och klistra in i .env-filen:')
console.log()
console.log(`ENCRYPTION_KEY=${key}`)
console.log()
console.log('OBS: Dela aldrig nyckeln med någon och commita den inte till Git!')
console.log()
