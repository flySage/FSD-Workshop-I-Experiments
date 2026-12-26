// Experiment 7: MongoDB database and collection setup.
// Run with: mongosh "mongodb://127.0.0.1:27017" setup.mongodb.js

const studentDb = db.getSiblingDB("studentDB");

if (!studentDb.getCollectionNames().includes("students")) {
  studentDb.createCollection("students");
  print('Created collection "students".');
} else {
  print('Collection "students" already exists.');
}

// Insert one starter document only when the roll number is not already present.
studentDb.students.updateOne(
  { rollNo: "CSE001" },
  { $setOnInsert: { rollNo: "CSE001", name: "Aarav Sharma", age: 20, branch: "CSE" } },
  { upsert: true }
);

print("Databases:");
try {
  printjson(db.adminCommand({ listDatabases: 1 }).databases.map(({ name }) => name));
} catch (error) {
  print("The current MongoDB user cannot list all databases; verify studentDB directly in Compass or with an authorized account.");
}
print("Collections in studentDB:");
printjson(studentDb.getCollectionNames());
print("Sample student document:");
printjson(studentDb.students.findOne({ rollNo: "CSE001" }));
