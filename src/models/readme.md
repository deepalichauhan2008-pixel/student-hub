# StudentHub

StudentHub is a full-stack MERN web application built for managing student records, backend APIs, and frontend workflows as part of the Frigga Cloud technical assessment.

## Project Structure

- `backend/` — Express server, config, controllers, middleware, routes, utils, tests, and Mongoose models (`src/models/Student.js`)
- `frontend/` — Client-side application
- `docs/` — Project documentation
- `tests/` — Test suites

## Tech Stack

- **Frontend:** React / JavaScript, Vite or web tooling
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (Mongoose)
- **Deployment:** Vercel (Frontend), Render (Backend), MongoDB Atlas (Database)

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/your-username/student-hub.git](https://github.com/your-username/student-hub.git)
   cd StudentHub
2. Install backend dependencies:
   cd backend
   npm install
3. Configure environment variables:

   Copy .env.example to .env and set PORT, MONGODB_URI, and any auth/API keys.

4. Run the backend server:

Bash
npm run dev
(Or npm start for production.)

5. Install and run frontend dependencies:

Bash
cd ../frontend
npm install
npm run dev
Code0 VS Code Extension Use Cases
1. Schema & Model Inspection: Quickly review Mongoose fields and validation rules inside backend/src/models/Student.js.

2. Endpoint & Controller Navigation: Trace request flows across routes, controllers, and middleware during API debugging.

3. Environment Variable Auditing: Cross-check .env.example keys against server startup config before deployment.

4. Git & Sync Verification: Confirm branch state and staged changes before pushing updates to GitHub.

5. Documentation Drafting: Keep README setup steps and project notes aligned with folder structure changes.

Deployment
Database: Create a cluster in MongoDB Atlas and whitelist network access.

Backend (Render): Deploy the backend service with npm install as build command and npm start (or your entry script) as start command, then add MONGODB_URI.

Frontend (Vercel): Deploy the frontend app and set the backend API base URL in environment variables.