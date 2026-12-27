\# Experiment 07: MongoDB Database and Collection Setup



\## Aim

To create a MongoDB database and collection and insert a sample student document.



\## Software Used

\- MongoDB Community Server

\- MongoDB Shell (mongosh)



\## Procedure

1\. Started the MongoDB server.

2\. Connected to MongoDB using mongosh.

3\. Created a database named `studentDB`.

4\. Created a collection named `students`.

5\. Inserted a sample student document.

6\. Retrieved the document using the find command.

7\. Verified the database and collection.



\## Commands Used



```javascript

use studentDB

db.createCollection("students")

db.students.insertOne({

&#x20; rollNo: "ELCE001",

&#x20; name: "Student One",

&#x20; age: 19,

&#x20; branch: "ELCE"

})

db.students.find()

show dbs

show collections

```



\## Result

Successfully created the `studentDB` database and `students` collection. Inserted and retrieved a sample student document.

