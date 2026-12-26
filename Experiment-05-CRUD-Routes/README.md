# Experiment 5 – Implementing GET, POST, PUT and DELETE Routes in Node.js

**Aim:** Implement in-memory student CRUD routing with the built-in HTTP module, parse JSON request bodies, and return meaningful status codes.

## Steps to run

```bash
cd Experiment-05-CRUD-Routes
npm start
```

The server runs at `http://localhost:3000`. Use Postman to test the following routes. For POST and PUT, choose **Body → raw → JSON** and set `Content-Type: application/json`.

| Method | URL | Example body | Expected status |
|---|---|---|---:|
| GET | `http://localhost:3000/students` | — | 200 |
| POST | `http://localhost:3000/students` | `{ "name": "Diya", "age": 21 }` | 201 |
| PUT | `http://localhost:3000/students/ID_FROM_POST` | `{ "name": "Diya Sharma", "age": 22 }` | 200 |
| DELETE | `http://localhost:3000/students/ID_FROM_POST` | — | 200 |

The POST response contains a generated numeric `id`; use that actual value in PUT and DELETE. A GET `/students/:id` route is also provided to inspect one record.

## Error handling and expected result

Invalid JSON or invalid student data returns 400. A missing student or unknown route returns 404. Successful creation returns 201; successful read/update/delete returns 200. Records are stored in memory and reset when the server stops.

Capture separate GET, POST, PUT and DELETE screenshots in the root `output/` folder using the filenames `Experiment-05-GET.png`, `Experiment-05-POST.png`, `Experiment-05-PUT.png` and `Experiment-05-DELETE.png`.
