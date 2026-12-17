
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
Run `cd server && npm test`. All 5 automated tests passed and the React production build succeeded in the environment where the code was generated. The tests cover input validation, malformed JSON, reminders, statistics and CSV safety. They do not use a database, so database operations need the manual checks below.

Manual checklist (tick after running):
- [ ] Add a job and reload: it persists
- [ ] Drag to another column: history updates
- [ ] Edit, delete and search
- [x] Export CSV
- [ ] Stop the API, then try an action: an error appears

Setup note: run `npm install` inside `server` and `client`, not the project root. Docker is optional if MongoDB is installed locally.

## Known limitations
- No authentication; intended for a single user
- No pagination; search is client-side
- Drag and drop does not work on most touch screens (use the status menu)
- Reminders appear in the app only
- No automated tests for database operations or React components

## Screenshots
### Empty board
![Empty board](docs/Screenshot%202026-12-17%20085059.png)

### Changing a job status
![Changing a job status](docs/Screenshot%202026-12-17%20085148.png)

### CSV export
![CSV export](docs/Screenshot%202026-12-17%20085302.png)

## AI development experience
Claude (by Anthropic) wrote the initial code, tests and README.

### Code0
| Task | What I asked Code0 | What I verified myself | Outcome |
|---|---|---|---|
| 1. Understanding | Explain the "Add job" flow from the form to MongoDB | Pending | Code0 traced the flow through Form.jsx, App.jsx, api.js, routes.js and logic.js |
| 2. Testing | Add create, update and delete tests using mongodb-memory-server | Pending | Code0 wrote a new file, crud.test.js; test results pending |
| 3. New feature | Add an optional location field to the model, validation, form, card and CSV export | Pending | Code0's first edit to model.js failed to match the file; final result pending |

#### Code0 screenshots
![Code0 explaining the Add job flow](docs/code0-explain.png)
![Code0 writing CRUD tests](docs/code0-tests.png)
![Code0 adding a location field](docs/code0-location.png)
