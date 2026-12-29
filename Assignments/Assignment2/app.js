const express = require("express");
const {
    getNextStudentId,
    parsePositiveId,
    validateStudentPayload,
} = require("./helpers");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to read JSON data
app.use(express.json());

// Student data
let students = [
    {
        id: 1,
        name: "Rini",
        age: 20,
        course: "CSE"
    },
    {
        id: 2,
        name: "Aman",
        age: 21,
        course: "CSE"
    }
];

// Home route
app.get("/", (req, res) => {
    res.send("Student REST API is running");
});

// 1. POST - Add a new student
app.post("/students", (req, res) => {
    const check = validateStudentPayload(req.body);
    if (!check.valid) {
        return res.status(400).json({ message: check.error });
    }

    const newStudent = {
        id: getNextStudentId(students),
        ...check.value,
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// 2. GET - Retrieve all students
app.get("/students", (req, res) => {
    res.json(students);
});

// 3. GET - Retrieve a single student by ID
app.get("/students/:id", (req, res) => {
    const id = parsePositiveId(req.params.id);
    if (id === null) {
        return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = students.find((s) => s.id === id);
    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// 4. PUT - Update a student by ID
app.put("/students/:id", (req, res) => {
    const id = parsePositiveId(req.params.id);
    if (id === null) {
        return res.status(400).json({ message: "Invalid student ID" });
    }

    const check = validateStudentPayload(req.body);
    if (!check.valid) {
        return res.status(400).json({ message: check.error });
    }

    const index = students.findIndex((student) => student.id === id);
    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students[index] = {
        id,
        ...check.value,
    };

    res.json({
        message: "Student updated successfully",
        student: students[index]
    });
});

// 5. DELETE - Delete a student by ID
app.delete("/students/:id", (req, res) => {
    const id = parsePositiveId(req.params.id);
    if (id === null) {
        return res.status(400).json({ message: "Invalid student ID" });
    }

    const index = students.findIndex((student) => student.id === id);
    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1)[0];

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent
    });
});

// Start server only when executed directly
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

module.exports = app;
