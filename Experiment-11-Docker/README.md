# Experiment 11 – Dockerizing a Node.js and MongoDB Application (Value Added)

**Aim:** Create a Docker image for a Node.js/Express student API, run MongoDB in a separate container, pass configuration through environment variables, and test the application locally.

## Requirements

Docker Desktop or Docker Engine with the Docker Compose plugin.

## Build and run (recommended Compose workflow)

From this directory:

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f api
```

Compose builds the `fsd-student-api` image, starts MongoDB, waits for its health check, and starts the API with `MONGODB_URI=mongodb://mongo:27017/studentDB`. MongoDB data is kept in the named volume `student-mongo-data`.

Open and test:

- `http://localhost:3000/` – API message
- `http://localhost:3000/health` – health check
- `http://localhost:3000/students` – student list

POST a student to `http://localhost:3000/students` with JSON:

```json
{
  "rollNo": "CSE301",
  "name": "Aditi",
  "age": 20,
  "branch": "CSE"
}
```

## Inspect and stop

```bash
docker ps
docker logs fsd-student-api
docker compose down
```

To remove the MongoDB volume too (this deletes persisted experiment data):

```bash
docker compose down -v
```

## Manual Docker commands

```bash
docker build -t fsd-student-api .
docker network create fsd-network
docker run -d --name fsd-mongo --network fsd-network -v fsd-mongo-data:/data/db mongo:7
docker run -d --name fsd-student-api --network fsd-network -p 3000:3000 -e PORT=3000 -e MONGODB_URI=mongodb://fsd-mongo:27017/studentDB fsd-student-api
docker ps
docker logs fsd-student-api
docker stop fsd-student-api fsd-mongo
docker rm fsd-student-api fsd-mongo
```

The Compose method is preferred because it includes a MongoDB health check and startup dependency. Never put real credentials in the Dockerfile or commit `.env`.

## Expected result

The image builds, both containers run, `docker ps` shows the API port mapping `0.0.0.0:3000->3000/tcp`, and the browser/Postman can reach the API. Capture genuine build, `docker ps`, logs and API output in `output/Experiment-11.png`.
