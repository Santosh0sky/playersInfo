# Cricket Player Info & Career Stats App (Full-Stack)

A full-stack **React 19 + Node.js + Express 5 + Sequelize + MySQL** web application for storing, searching, viewing, updating, and deleting cricket player profiles and career statistics.

---

## Tech Stack
- **Frontend:** React 19, Create React App, CSS
- **Backend:** Node.js, Express 5, CORS, dotenv
- **Database:** MySQL (`mysql2`) with Sequelize ORM

---

## Player Schema (`Players`)
Tracks `name`, `dateOfBirth`, `photoUrl`, `birthplace`, `career` bio, `numberOfMatches`, `score`, `fifties`, `centuries`, and `wickets`.

---

## REST API Endpoints (`/api/players`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/players` | Create a new player profile |
| `GET` | `/api/players` | List all players |
| `GET` | `/api/players/search` | Search players by name |
| `GET` | `/api/players/:id` | Get a single player by ID |
| `PUT` | `/api/players/:id` | Update player details/stats |
| `DELETE` | `/api/players/:id` | Delete a player profile |

---

## Running Locally

### 1. Backend (`http://localhost:5000`)
```bash
cd backend
npm install
# Configure MySQL credentials in .env / config/database.js
npm start
```

### 2. Frontend (`http://localhost:3000`)
```bash
cd frontend
npm install
npm start
```
