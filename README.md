# FSD Workshop-I Experiments (25VA351)

**ABES Engineering College, Ghaziabad – B.Tech ELCE, Semester III, Session 2026–27**

- **Student name:** Utkarsh Srivastava
- **Roll number:** 2500320230075
- **Branch / section:** ELCE – B
- **Repository:** `FSD-Workshop-I-Experiments`

This repository contains the source code and run instructions for Experiments 1–12 from the FSD Workshop-I lab manual. Experiments 11 and 12 are the value-added experiments.

## Index

| No. | Experiment | Folder |
|---:|---|---|
| 1 | Node.js Event-Driven Programming and Event Loop | `Experiment-01-Event-Loop/` |
| 2 | File Handling Using the Node.js fs Module | `Experiment-02-File-Handling/` |
| 3 | Creating a Basic HTTP Server Using Node.js | `Experiment-03-HTTP-Server/` |
| 4 | Building a Basic GraphQL API | `Experiment-04-GraphQL-API/` |
| 5 | Implementing GET, POST, PUT and DELETE Routes in Node.js | `Experiment-05-CRUD-Routes/` |
| 6 | Express Server Serving Separate HTML Pages | `Experiment-06-Express-HTML-Pages/` |
| 7 | MongoDB Database and Collection Setup | `Experiment-07-MongoDB-Setup/` |
| 8 | MongoDB CRUD Operations Using mongosh | `Experiment-08-Mongosh-CRUD/` |
| 9 | Developing a REST API Using Express and MongoDB | `Experiment-09-REST-API/` |
| 10 | Version Control and GitHub Submission | `Experiment-10-Git-GitHub/` |
| 11 | Dockerizing a Node.js and MongoDB Application (Value Added) | `Experiment-11-Docker/` |
| 12 | Student Management System Using MERN, Docker and Render (Value Added) | `Experiment-12-MERN-Student-System/` |

## General requirements

- Install Node.js LTS and npm. Use `node --version` and `npm --version` to check them.
- Install MongoDB Community Server and `mongosh`, or use a MongoDB Atlas cluster for database experiments.
- Install Git. Install Docker Desktop or Docker Engine for Experiment 11 and 12.
- Run `npm install` inside each experiment directory that contains a `package.json` before starting it.
- Do not upload `node_modules/`, `.env` files, credentials, API keys or other secrets.
- In MongoDB experiments, use the database and collection names specified in the lab manual.

## Output evidence

Save genuine screenshots of your own terminal, browser, mongosh, Postman and Docker/Render output in the root `output/` directory. The instructions require one or more screenshots per experiment. Suggested filenames include:

- `Experiment-01.png` … `Experiment-04.png`
- `Experiment-05-GET.png`, `Experiment-05-POST.png`, `Experiment-05-PUT.png`, `Experiment-05-DELETE.png`
- `Experiment-06.png` … `Experiment-12.png`

No demonstration screenshots have been fabricated or included. Capture the results after running the programs in your own environment.

## Suggested working order

Complete, run, verify, screenshot, commit and push Experiments 1 through 12 in sequence. The individual experiment README files contain their exact commands and verification steps. The complete commit-by-commit command list is in `GIT-COMMIT-MESSAGES.md`; Experiment 10 also explains the GitHub workflow. The Render Blueprint is at the repository root in `render.yaml`.

## Important notes

- Experiments 1–6 are Node.js / Express / GraphQL exercises. Experiments 7–8 are run in `mongosh`. Experiment 9 is a MongoDB-backed Express API. Experiment 10 documents the GitHub workflow. Experiments 11–12 use Docker; Experiment 12 also includes a React/Vite frontend.
- In-memory data used in Experiments 5 resets when the server stops. MongoDB data persists in the database.
- For Experiments 9 and 12, copy `.env.example` to `.env` and fill in your own local or Atlas connection values. Never commit `.env`.
- Render deployment, MongoDB Atlas configuration, GitHub pushes and screenshots require your own accounts and local environment; the repository includes deployment configuration and instructions, not fabricated deployment results.
