db = db.getSiblingDB("studentDB");

db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ELCE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
]);

print("All students:");
printjson(db.students.find().toArray());

print("Students older than 20:");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

db.students.updateOne(
  { rollNo: "CSE101" },
  { $set: { age: 20 } }
);

print("Updated student:");
printjson(db.students.findOne({ rollNo: "CSE101" }));

db.students.deleteOne({ rollNo: "CSE104" });

print("Remaining students:");
printjson(db.students.find().toArray());