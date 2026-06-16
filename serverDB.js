const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

function getStudents() {
    const data = fs.readFileSync("students.json", "utf-8");
    return JSON.parse(data);
}

function saveStudents(students) {
    fs.writeFileSync("students.json", JSON.stringify(students, null, 2));
}

app.get('/api/users', (req, res) => {
    res.json(getStudents());
});

app.get('/api/users/:id', (req, res) => {
    const student = getStudents().find(u => u.id == parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: 'student not found' });
    res.json(student);
});

app.post('/api/users', (req, res) => {
    const students = getStudents();
    const newUser = {
        id: students.length > 0 ? students[students.length - 1].id + 1 : 1,
        ...req.body
    };
    students.push(newUser);
    saveStudents(students);
    res.status(201).json({ message: "student added", user: newUser });
});

app.put('/api/users/:id', (req, res) => {
    const students = getStudents();
    const index = students.findIndex(u => u.id == parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'user not found' });
    students[index] = { ...students[index], ...req.body };
    saveStudents(students);
    res.json({ message: "student data updated", user: students[index] });
});

app.delete('/api/users/:id', (req, res) => {
    const students = getStudents();
    const index = students.findIndex(u => u.id == parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'user not found' });
    const deleted = students.splice(index, 1);
    saveStudents(students);
    res.json({ message: 'student deleted', user: deleted[0] });
});


app.listen(3000, () => {
    console.log('server started at port 3000');
});
