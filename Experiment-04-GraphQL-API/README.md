# Experiment 4 – Building a Basic GraphQL API

**Aim:** Create a basic GraphQL API using GraphQL with Express integration, define a schema and resolvers, and query sample student data.

## Requirements and installation

Node.js LTS and npm.

```bash
cd Experiment-04-GraphQL-API
npm install
npm start
```

Open `http://localhost:4000/graphql`. GraphiQL is enabled for this exercise.

## Queries to test

Get all students:

```graphql
query {
  students { id name age branch }
}
```

Get one student:

```graphql
query {
  student(id: "1") { name branch }
}
```

## Expected result

The first query returns Aarav (20, CSE) and Diya (21, IT). The second returns `{ "name": "Aarav", "branch": "CSE" }`. GraphQL returns only the fields requested by the query.

`express-graphql` 0.12 and GraphQL 15 are pinned to a compatible combination. Capture GraphiQL queries and responses as `output/Experiment-04.png`.
