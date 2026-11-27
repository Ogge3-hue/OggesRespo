const crypto = require('crypto')

const ALGO = 'aes-256-gcm'

// Kryptera en sträng → returnerar "iv:authTag:ciphertext" för lagring i DB
function encrypt(plaintext, keyHex) {
  const key = Buffer.from(keyHex, 'hex')
  const iv  = crypto.randomBytes(12)                     // 96-bit IV för GCM

  const cipher = crypto.createCipheriv(ALGO, key, iv)
  let encrypted = cipher.update(plaintext, 'utf8', 'hex')
  encrypted    += cipher.final('hex')
  const authTag = cipher.getAuthTag().toString('hex')

  return `${iv.toString('hex')}:${authTag}:${encrypted}`
}

// Dekryptera → returnerar ursprunglig sträng
function decrypt(stored, keyHex) {
  const key = Buffer.from(keyHex, 'hex')
  const [ivHex, authTagHex, ciphertext] = stored.split(':')

  const decipher = crypto.createDecipheriv(
    ALGO, key, Buffer.from(ivHex, 'hex')
  )
  decipher.setAuthTag(Buffer.from(authTagHex, 'hex'))

  let decrypted  = decipher.update(ciphertext, 'hex', 'utf8')
  decrypted     += decipher.final('utf8')
  return decrypted
}

module.exports = { encrypt, decrypt }
