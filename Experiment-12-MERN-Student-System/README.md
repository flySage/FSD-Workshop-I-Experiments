# Experiment 12 – Student Management System Using MERN, Docker and Render (Value Added)

**Aim:** Build a student management system with a React frontend, Express/Mongoose backend and MongoDB database; provide create, read and delete operations (plus update as an extension), containerize the services and prepare Render deployment.

## Project structure

```text
Experiment-12-MERN-Student-System/
├── backend/       Express API, Mongoose model, Dockerfile, .env.example
├── frontend/      React + Vite application, student service and Dockerfile
├── docker-compose.yml
└── render.yaml
```

## 1. Run locally

Start MongoDB locally, then open two terminals.

Backend terminal:

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env`. Configure `MONGODB_URI` in `backend/.env`. The backend defaults to `http://localhost:5000` and allows the Vite origin `http://localhost:5173`.

Frontend terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). The frontend service reads `VITE_API_BASE_URL` and calls the backend.

## 2. API endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `http://localhost:5000/health` | Health check |
| GET | `http://localhost:5000/api/students` | List students |
| POST | `http://localhost:5000/api/students` | Add student |
| PUT | `http://localhost:5000/api/students/:id` | Update student (extension) |
| DELETE | `http://localhost:5000/api/students/:id` | Delete student |

POST JSON example:

```json
{
  "rollNo": "CSE301",
  "name": "Aditi",
  "age": 20,
  "branch": "CSE"
}
```

The UI displays students, validates required form fields, adds a student, refreshes the list and deletes a selected student. Records persist in MongoDB after page refresh.

## 3. Run the complete stack with Docker Compose

From the experiment root:

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f backend
```

Open `http://localhost:8080` (React frontend), `http://localhost:5000/health` (backend health) and `http://localhost:5000/api/students` (API). Compose builds frontend and backend images and uses a persistent MongoDB volume. The Vite API URL is supplied at frontend build time; change the Compose build argument when using a different backend host.

Stop the services:

```bash
docker compose down
```

Add `-v` only when you intentionally want to delete the MongoDB data volume.

## 4. Deploy on Render

1. Push the repository to GitHub.
2. Create a MongoDB Atlas database and obtain a connection URI. Add Render's outbound IP access as required by the Atlas plan/configuration; do not expose database credentials.
3. In Render, create services from the repository using the root-level `render.yaml` blueprint, or create the backend Docker web service and frontend static site separately.
4. Backend service: root directory `Experiment-12-MERN-Student-System/backend`; Docker runtime; set `MONGODB_URI` to the Atlas URI and `CLIENT_ORIGIN` to the deployed frontend URL. Use port 5000 (Render also supplies its PORT environment variable).
5. Frontend static site: root directory `Experiment-12-MERN-Student-System/frontend`; build command `npm install && npm run build`; publish directory `dist`; set `VITE_API_BASE_URL` to the deployed backend's public URL, without a trailing slash.
6. Redeploy the frontend after setting `VITE_API_BASE_URL`. Confirm the backend CORS origin matches the exact deployed frontend origin.
7. Open the deployed frontend, add a student, refresh the browser and confirm the record remains. Test delete as well.

The `render.yaml` uses `sync: false` for secrets and environment-specific URLs. Enter these values in the Render dashboard; do not commit credentials. Render settings, plans and availability can change, so follow the current dashboard prompts if they differ.

## Expected result

The React page shows a form and student list. Adding a valid record returns a success message and refreshes the list; deleting a record removes it from the list. After refreshing the page, MongoDB-backed records remain. The Docker Compose version exposes the frontend on port 8080 and backend on port 5000. Deployment is complete only after you configure your own Atlas/Render settings and verify the public URL.

Capture your actual UI, API, Docker and deployed output as `output/Experiment-12.png`. Do not submit a placeholder as proof of deployment.
