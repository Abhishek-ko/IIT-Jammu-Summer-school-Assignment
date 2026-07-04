const express = require('express');
const morgan = require('morgan'); // Third-party middleware
const app = express();
const PORT = 3000;

// 1. INBUILT MIDDLEWARE 
app.use(express.json());

// 2. THIRD-PARTY MIDDLEWARE 
app.use(morgan('dev'));

// 3. CUSTOM MIDDLEWARE 
const requestLogger = (req, res, next) => {
    const currentTimestamp = new Date().toISOString();
    const userIP = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    
    console.log(`\n=== CUSTOM LOGGER ===`);
    console.log(`Time: [${currentTimestamp}]`);
    console.log(`Method: ${req.method}`);
    console.log(`URL: ${req.originalUrl}`);
    console.log(`User IP: ${userIP}`);
    console.log(`=====================\n`);
    
    next(); 
};
app.use(requestLogger);

const students = [
    { id: 1, name: "Abhishek", stream: "AI" },
    { id: 2, name: "Aman", stream: "WebDev" }
];

// 4. ROUTES IMPLEMENTING PARAMS, QUERY PARAMS, & REQ BODY

app.get('/api/students', (req, res) => {
    const streamQuery = req.query.stream;
    if (streamQuery) {
        const filtered = students.filter(s => s.stream.toLowerCase() === streamQuery.toLowerCase());
        return res.json({ message: `Filtered by stream: ${streamQuery}`, data: filtered });
    }
    res.json({ message: "All students fetched", data: students });
});

app.get('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student found", data: student });
});

app.post('/api/students', (req, res) => {
    const { name, stream } = req.body;
    if (!name || !stream) return res.status(400).json({ error: "Missing name or stream" });
    
    const newStudent = { id: students.length + 1, name, stream };
    students.push(newStudent);
    res.status(201).json({ message: "Student added", data: newStudent });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});