# StudentHub — College Student Record Management System

A beginner-friendly MERN application for managing college student records.

## Features
- Dashboard totals for students and courses
- Create, read, update and delete student records
- Search by name, roll number or email
- Filter by course and semester
- Server-side validation and duplicate roll-number/email checks
- Centralized API error handling
- Responsive React interface

## Technology
- MongoDB + Mongoose
- Express.js + Node.js
- React.js + Vite
- Plain CSS
- Node's built-in test runner for backend validation tests

## Architecture
```text
StudentHub/
  backend/
    src/
      config/       MongoDB connection
      controllers/  Request handlers
      middleware/   Error handling
      models/       Mongoose schema
      routes/       REST API routes
      utils/        Validation helpers
    tests/
  frontend/
    src/
      components/
      pages/
      services/
      App.jsx
      main.jsx
```

## Requirements
- Node.js 20 or newer (LTS recommended)
- npm
- MongoDB Atlas account or local MongoDB

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGODB_URI`. Keep secrets private.
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite (usually `http://localhost:5173`).

## Environment variables
Backend `.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```
Do not commit `.env`. The `.env.example` file is safe to commit.

## API
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Server health |
| GET | `/students` | List/search/filter students |
| GET | `/students/:id` | Get one student |
| POST | `/students` | Create student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |
| GET | `/dashboard` | Dashboard summary |

Query parameters for `GET /students`: `search`, `course`, `semester`.

## Testing
```bash
cd backend
npm test
```
The tests cover input validation helpers. Also manually verify create, list, update, delete, search, filters and duplicate handling using the UI or an API client.

## Code0 development log (complete honestly)
The assessment asks for 3–5 real Code0 activities. Use the Code0 VS Code extension during your own development, then replace the template below with what actually happened. Do not claim activities you did not perform.

1. **Activity:** [e.g. ask Code0 to explain the student schema]
   - Code0 assistance: [what it suggested]
   - Independent verification: [what you checked]
   - Outcome: [what you changed or confirmed]

2. **Activity:** [e.g. ask Code0 to review API validation]
   - Code0 assistance:
   - Independent verification:
   - Outcome:

3. **Activity:** [e.g. ask Code0 to help debug frontend API integration]
   - Code0 assistance:
   - Independent verification:
   - Outcome:

Optional activities 4–5 may be added using the same format.

## Known limitations
- This starter version has no user authentication or role-based access.
- Student records are intended for a demo; use fictional data only.
- File uploads, attendance, fee payments and deployment are not included.
- Add production authentication, authorization, rate limiting and privacy controls before using real student data.

## Before submission
- [ ] Set up and run both frontend and backend locally
- [ ] Connect MongoDB and test database persistence
- [ ] Test all CRUD, search, filters and validation
- [ ] Add your own screenshots to `docs/screenshots/`
- [ ] Complete the genuine Code0 activity log
- [ ] Create a public GitHub repository and push the project
- [ ] Deploy frontend/backend and add verified demo URLs
