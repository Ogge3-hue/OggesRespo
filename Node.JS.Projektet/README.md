# Coworking Booking API

Ett REST-API byggt med Node.js och Express för att boka rum i ett coworking-space. Användare kan registrera sig, logga in och boka rum. Administratörer kan hantera rum och användare.

> **Status:** Under utveckling. Projektstrukturen och beroendena är på plats, men koden i filerna är ännu inte skriven.

## Teknikstack

| Område | Paket |
|---|---|
| Server | [Express](https://expressjs.com/) |
| Databas | MongoDB med [Mongoose](https://mongoosejs.com/) |
| Autentisering | `jsonwebtoken` (JWT), `bcrypt` (lösenordshashning) |
| Validering | `express-validator` |
| Säkerhet & loggning | `helmet`, `cors`, `morgan` |
| Cache | `redis` |
| Realtid | `socket.io` |
| Konfiguration | `dotenv` |
| Utveckling | `nodemon` |

## Projektstruktur

```
Node.JS.Projektet/
├── src/
│   ├── config/
│   │   └── db.js                 # Anslutning till MongoDB
│   ├── models/
│   │   ├── User.js               # Användare (namn, e-post, lösenord, roll)
│   │   ├── Room.js               # Rum (namn, kapacitet, typ)
│   │   └── Booking.js            # Bokning (rum, användare, start- och sluttid)
│   ├── routes/
│   │   ├── authRoutes.js         # Registrering och inloggning
│   │   ├── roomRoutes.js         # Endpoints för rum
│   │   ├── bookingRoutes.js      # Endpoints för bokningar
│   │   └── userRoutes.js         # Endpoints för användare
│   ├── controllers/
│   │   ├── authController.js     # Logik för registrering och inloggning
│   │   ├── roomController.js     # CRUD-logik för rum
│   │   ├── bookingController.js  # CRUD-logik för bokningar
│   │   └── userController.js     # Logik för användarhantering
│   ├── middleware/
│   │   ├── authMiddleware.js     # Verifierar JWT och skyddar routes
│   │   └── errorMiddleware.js    # Central felhantering
│   ├── app.js                    # Skapar Express-appen, middleware och routes
│   └── server.js                 # Startpunkt: ansluter till databasen och startar servern
├── .env                          # Miljövariabler (ingår inte i git)
├── .env.example                  # Mall för miljövariabler
├── .gitignore
├── package.json
└── README.md
```

### Hur delarna hänger ihop

```
Request → routes → middleware (auth) → controllers → models → MongoDB
                                             ↓
                                   errorMiddleware (vid fel)
```

- **routes** bestämmer vilken URL och HTTP-metod som går till vilken controller-funktion.
- **middleware** körs innan controllern, till exempel för att kontrollera att användaren är inloggad.
- **controllers** innehåller logiken: de läser och skriver data via modellerna och skickar svaret.
- **models** definierar hur datan ser ut i databasen.
- **app.js** och **server.js** är uppdelade så att appen kan testas utan att servern startas.

## Kom igång

### Krav

- [Node.js](https://nodejs.org/)
- En MongoDB-databas, lokal eller [MongoDB Atlas](https://www.mongodb.com/atlas)
- Redis (valfritt, för cache)

### Installation

```bash
npm install
```

Kopiera `.env.example` till `.env` och fyll i dina värden:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/coworking
JWT_SECRET=byt-till-en-lång-hemlig-sträng
REDIS_URL=redis://localhost:6379
```

### Starta servern

```bash
npm run dev   # utvecklingsläge med nodemon (startar om vid ändringar)
npm start     # vanlig start
```

## Planerade endpoints

| Metod | Endpoint | Beskrivning |
|---|---|---|
| POST | `/api/auth/register` | Registrera ny användare |
| POST | `/api/auth/login` | Logga in och få en JWT |
| GET | `/api/rooms` | Lista alla rum |
| POST | `/api/rooms` | Skapa rum (admin) |
| PUT | `/api/rooms/:id` | Uppdatera rum (admin) |
| DELETE | `/api/rooms/:id` | Ta bort rum (admin) |
| GET | `/api/bookings` | Lista bokningar |
| POST | `/api/bookings` | Skapa bokning |
| PUT | `/api/bookings/:id` | Ändra bokning |
| DELETE | `/api/bookings/:id` | Avboka |
| GET | `/api/users` | Lista användare (admin) |
| DELETE | `/api/users/:id` | Ta bort användare (admin) |

Endpoints som kräver inloggning skickar token i headern:

```
Authorization: Bearer <token>
```
