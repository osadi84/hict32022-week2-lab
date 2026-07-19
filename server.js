const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const users = require('./data.js');
const jwt = require('jsonwebtoken');
const SECRET_KEY = 'hict32022-super-secret';
const { verifyToken } = require('./middleware/auth');

let books = [
    { id: 1, title: "Harry Potter" },
    { id: 2, title: "Lord of the Rings" }
];

app.get('/api/books', (req, res) => {
    res.json(books);
});

app.post('/api/books', (req, res) => {
    const newBook = req.body;
    books.push(newBook);
    res.send("Book added successfully!");
});

// 5. LOGIN ROUTE: issue a JWT
app.post('/login', (req, res) => {
    if (!req.body || !req.body.username || !req.body.password) {
        return res.status(400).json({ message: 'Username and password are required.' });
    }

    const { username, password } = req.body;
    const foundUser = users.find(u => u.username === username && u.password === password);
    if (!foundUser) {
        return res.status(401).json({ message: 'Invalid username or password.' });
    }

    const token = jwt.sign(
        { id: foundUser.id, username: foundUser.username, role: foundUser.role },
        SECRET_KEY,
        { expiresIn: '1h' }
    );

    res.json({ message: 'Login successful!', token: token });
});

// 6. DASHBOARD ROUTE: locked behind the gate
app.get('/dashboard', verifyToken, (req, res) => {
    res.json({ message: `Welcome, ${req.user.username}!`, user: req.user });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});