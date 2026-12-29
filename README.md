# Full-Stack Development — Semester 3 Backend

Node.js and Express backend coursework covering raw `http` servers, JSON file
persistence, and RESTful CRUD APIs.

## Projects

| Path | Description |
|---|---|
| `app.js` / `students.json` | Raw Node.js `http` Student Management web app with HTML form and records table (HTML-escaped output). |
| `Assignments/Assignment1/` | Early Node.js file/student data assignment. |
| `Assignments/Assignment2/` | Express 5 Student REST API (`GET`, `POST`, `PUT`, `DELETE` on `/students`) with input validation and safe ID generation. |

## Running Locally

### Student Management HTTP App
```bash
node app.js
```
Open `http://localhost:3000`.

### Assignment 2 — Express REST API
```bash
cd Assignments/Assignment2
npm install
node app.js
```

### API Endpoints (Assignment 2)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check message |
| `GET` | `/students` | List all students |
| `GET` | `/students/:id` | Get a single student by ID (`400` if invalid, `404` if missing) |
| `POST` | `/students` | Add a validated student (`name`, `age`, `course`) |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |

> Note: Existing `node_modules/` directories from earlier commits are preserved; `.gitignore` prevents tracking future dependency installs.
