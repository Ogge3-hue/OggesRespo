# Lektion 6 — Kryptera känslig data

Du har fått ett enkelt kundregister-API som **ännu inte krypterar** känslig data.  
Din uppgift är att lägga till kryptering och reflektera kring GDPR.

---

## Kom igång

### 1. Installera beroenden

```bash
npm install
```

### 2. Generera en krypteringsnyckel

```bash
node generate-key.js
```

Kopiera raden `ENCRYPTION_KEY=abc123...` som skrivs ut och klistra in den i `.env`-filen (ersätt `PLACEHOLDER_...`).

### 3. Starta appen

```bash
npm start
```

Appen kör nu på **http://localhost:3000**

### 4. Testa att det fungerar

**Lista alla kunder:**
```bash
curl http://localhost:3000/customers
```

**Skapa en ny kund:**
```bash
curl -X POST http://localhost:3000/customers \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Test Person\", \"email\": \"test@example.com\", \"phone\": \"070-000 00 00\"}"
```

**Windows PowerShell:**
```powershell
Invoke-RestMethod -Uri http://localhost:3000/customers `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"name": "Test Person", "email": "test@example.com", "phone": "070-000 00 00"}'
```

**Hämta en specifik kund:**
```bash
curl http://localhost:3000/customers/1
```

**Radera en kund:**
```bash
curl -X DELETE http://localhost:3000/customers/1
```

---

## Din uppgift

### Del 1 — Implementera kryptering (kod att lämna in)

**Steg 1 — Implementera `encrypt()` och `decrypt()` i `utils/crypto.js`**

Öppna filen och följ kommentarerna (TODO 1 och TODO 2).  
Använd Node.js inbyggda `crypto`-modul (ingen npm-installation behövs).

**Steg 2 — Aktivera kryptering i `app.js`**

Sök efter `TODO 2`, `TODO 3` och `TODO 4` i `app.js` och följ instruktionerna (avkommentera rätt rader).

**Steg 3 — Verifiera att det fungerar**

Skapa en ny kund via POST och öppna sedan `db.json` — email och phone ska nu se krypterade ut:

```json
"email": "a1b2c3d4...:e5f6...:7890abcd...",
```

> **OBS:** De tre ursprungliga kunderna i db.json har okrypterad data.  
> Radera dem och skapa nya för att testa krypteringen korrekt.

**Lämna in:** din `utils/crypto.js` + en kort förklaring av hur du krypterar fältet.

---

### Del 2 — GDPR-reflektion (skriftlig, 0,5–1 sida)

Titta på `DELETE /customers/:id` i `app.js` och besvara:

1. **Rätten att bli glömd:** Räcker det att radera raden ur databasen? Vad mer behöver hanteras?
2. **Backuper:** `db.json` kan finnas i flera kopior (backuper, versionshistorik). Hur hanterar du det?

---

## BONUS — Flytta nyckeln till Vault

Se **studentguiden → Tab 2** för att:

1. Starta Vault lokalt med Docker
2. Spara `encryption_key` i Vault under `secret/lektion6`
3. Öppna `utils/vault.js`, avkommentera koden och installera `node-vault`:
   ```bash
   npm install node-vault
   ```
4. Modifiera `app.js` enligt instruktionerna i `utils/vault.js`

---

## Projektstruktur

```
lektion-6-starter/
├── app.js            ← Express-server + API-routes (ändra här)
├── db.json           ← "Databas" (JSON-fil med kunddata)
├── generate-key.js   ← Generera krypteringsnyckel
├── .env              ← Miljövariabler (krypteringsnyckel)
└── utils/
    ├── crypto.js     ← TODO: Implementera encrypt() och decrypt()
    └── vault.js      ← BONUS: Hämta nyckel från Vault
```
