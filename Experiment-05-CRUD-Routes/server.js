const express = require('express');
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: 'Jiya' },
    { id: 2, name: 'Rahul' }
];

// GET - Display all students
app.get('/students', (req, res) => {
    res.json(students);
});

// POST - Add a student
app.post('/students', (req, res) => {
    const student = {
        id: students.length + 1,
        name: req.body.name
    };
    students.push(student);
    res.json(student);
});

// PUT - Update a student
app.put('/students/:id', (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).send('Student not found');

    student.name = req.body.name;
    res.json(student);
});

// DELETE - Remove a student
app.delete('/students/:id', (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.send('Student deleted successfully');
});

app.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});