# Experiment 8 – MongoDB CRUD Operations Using mongosh

**Aim:** Insert five student records into `studentDB.students`, retrieve all records, find students older than 20, update an age with `$set`, and delete one student.

## Run

Make sure Experiment 7 has created `studentDB.students`. Then run:

```bash
mongosh "mongodb://127.0.0.1:27017/studentDB" crud.mongodb.js
```

For Atlas, replace the local URI with your own connection URI. Keep credentials out of screenshots and Git.

## Operations in the script

1. Insert five records (`CSE101` to `CSE105`) with `rollNo`, `name`, `age` and `branch`.
2. Display all five records.
3. Find students whose age is greater than 20 using `$gt` (initially Diya, Kabir and Rohan).
4. Update Diya (`CSE102`) from age 21 to 22 using `$set`, then verify with `findOne()`.
5. Delete Meera (`CSE104`) using `deleteOne()` and display the four remaining records.

The script removes only these five experiment roll numbers before inserting them, making repeated runs predictable without deleting unrelated documents.

## Expected result

Five records are inserted; the age filter returns three records before the update; `updateOne()` matches one document; `deleteOne()` deletes one document; four experiment records remain.

Capture the mongosh output as `output/Experiment-08.png`.
