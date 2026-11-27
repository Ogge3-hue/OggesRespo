const bcrypt = require('bcrypt')

const SALT_ROUNDS = 12   // högre = säkrare men långsammare

// Hasha lösenord innan det sparas i DB
async function hashPassword(plainPassword) {
  return await bcrypt.hash(plainPassword, SALT_ROUNDS)
}

// Verifiera — jämför inmatat lösenord mot hashen i DB
async function verifyPassword(plainPassword, storedHash) {
  return await bcrypt.compare(plainPassword, storedHash)
}

module.exports = { hashPassword, verifyPassword }
