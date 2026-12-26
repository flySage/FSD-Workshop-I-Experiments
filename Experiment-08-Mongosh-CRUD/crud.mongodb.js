// Experiment 8: MongoDB CRUD operations using mongosh.
// Run against a studentDB containing a students collection:
// mongosh "mongodb://127.0.0.1:27017/studentDB" crud.mongodb.js

const studentDb = db.getSiblingDB("studentDB");
const students = studentDb.students;

// Five sample records. Use a fresh/cleared collection for the first run.
// The script replaces only these five exercise records for repeatable results.
students.deleteMany({ rollNo: { $in: ["CSE101", "CSE102", "CSE103", "CSE104", "CSE105"] } });
const insertResult = students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 20, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 19, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
]);
print("Q1 - Inserted five students:");
printjson(insertResult);

print("Q2 - All student records:");
printjson(students.find({}, { _id: 0 }).toArray());

print("Q3 - Students older than 20:");
printjson(students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray());

print("Q4 - Update Diya's age to 22 using $set:");
printjson(students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
));
print("Updated student:");
printjson(students.findOne({ rollNo: "CSE102" }, { _id: 0 }));

print("Q5 - Delete student CSE104:");
printjson(students.deleteOne({ rollNo: "CSE104" }));
print("Final student records:");
printjson(students.find({}, { _id: 0 }).toArray());
