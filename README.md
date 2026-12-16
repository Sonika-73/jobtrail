# JobTrail
A job application tracker. Job seekers lose track of where they applied and when to follow up; JobTrail shows the whole pipeline on one board.

## Features
- Add, edit, delete and search applications
- Drag-and-drop board (status menu as a keyboard and touch alternative)
- Follow-up reminder for Applied or Interview jobs unchanged for 7+ days
- Status history per job and interview-rate statistics
- CSV export, protected against spreadsheet formula injection
- Validation on client and server, with readable error messages

## Technologies
MongoDB, Mongoose, Express, React 18, Vite, Node.js 20+, node:test, Supertest

## Architecture
React (client) -> REST /api/applications -> Express routes -> logic (validation, stats) -> Mongoose -> MongoDB

    server/src    index (startup), app, routes, logic, model, errors
    server/tests  API validation and logic tests
    client/src    App (state), Form, Board, api (HTTP client)

| Method | Path (under /api/applications) | Purpose |
|---|---|---|
| GET | / | List jobs and stats |
| POST | / | Create |
| PATCH | /:id | Update or move |
| DELETE | /:id | Delete |
| GET | /export.csv | Download CSV |

## Setup and run
Needs Node.js 20+ and MongoDB (local, Atlas, or `docker compose up -d`).

    cd server && npm install && cp .env.example .env && npm run dev
    # second terminal
    cd client && npm install && npm run dev

Open http://localhost:5173. Run tests with `cd server && npm test`.

## Testing
Automated tests cover input validation, malformed requests, reminders, statistics and CSV safety. They do not use a database.

Manual checklist (tick after running):
- [ ] Add a job and reload: it persists
- [ ] Drag to another column: history updates
- [ ] Edit, delete and search
- [ ] Export CSV
- [ ] Stop the API: the UI shows an error

## Known limitations
- No authentication; run it for a single user only
- No pagination; search is client-side
- Drag and drop does not work on most touch screens (use the status menu)
- Reminders appear in the app only

## Screenshots
_Add screenshots to `docs/` and link them here._

## AI development experience (Code0)
_To be completed after using Code0. Record only what you actually did._

| Task | What I asked Code0 | What I verified myself | Outcome |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
