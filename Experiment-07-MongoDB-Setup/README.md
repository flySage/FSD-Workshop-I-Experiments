# Experiment 7 – MongoDB Database and Collection Setup

**Aim:** Connect to MongoDB, create a database named `studentDB` and a collection named `students`, insert a starter student document and verify the stored data.

## Requirements

MongoDB Community Server with `mongosh`, or a MongoDB Atlas deployment. For Atlas, create a database user and restrict the IP access list to your lab IP where possible. Do not put passwords in this repository.

## Local setup

Start the MongoDB service, then run from this folder:

```bash
mongosh "mongodb://127.0.0.1:27017" setup.mongodb.js
```

Or connect to your Atlas deployment and execute the contents of `setup.mongodb.js` in `mongosh` after connecting.

## Manual commands

```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
})
db.students.find()
show dbs
show collections
```

The supplied script safely checks whether the collection exists and uses an upsert for the starter record so it can be rerun without duplicating `CSE001`.

## Expected result

The shell uses `studentDB`, shows the `students` collection, and displays at least one student document. MongoDB may not list a database in `show dbs` until it contains data.

Capture the real mongosh output as `output/Experiment-07.png`.
