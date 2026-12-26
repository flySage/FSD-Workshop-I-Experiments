# Experiment 9 – Developing a REST API Using Express and MongoDB

**Aim:** Build a MongoDB-backed student REST API using Express and Mongoose with create, read, update and delete endpoints, environment configuration and error handling.

## Install and configure

```bash
cd Experiment-09-REST-API
npm install
cp .env.example .env
```

On Windows PowerShell use `Copy-Item .env.example .env`. Set `MONGODB_URI` in `.env` to your local MongoDB or Atlas URI. Keep `.env` private; only `.env.example` is committed.

## Run

```bash
npm start
```

The server starts only after a successful MongoDB connection. Default port: `3000`.

## API endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `http://localhost:3000/` | API welcome and endpoints |
| GET | `http://localhost:3000/health` | Application/database health |
| GET | `http://localhost:3000/students` | Get all students |
| POST | `http://localhost:3000/students` | Create a student |
| PUT | `http://localhost:3000/students/:id` | Update fields of a student by MongoDB `_id` |
| DELETE | `http://localhost:3000/students/:id` | Delete by MongoDB `_id` |

POST example (`Content-Type: application/json`):

```json
{
  "rollNo": "CSE201",
  "name": "Anaya",
  "age": 20,
  "branch": "CSE"
}
```

For PUT, use the `_id` returned by POST and a body such as `{ "age": 21 }`.

## Expected result and status codes

POST returns `201`; successful GET/PUT/DELETE return `200`. Invalid input or ObjectId returns `400`; duplicate roll number returns `409`; missing students/routes return `404`. Unexpected errors return `500`.

Test all routes in Postman and save genuine request/response screenshots in `output/`. The API requires a working MongoDB connection; it has not been connected to a personal database from this generated project.
