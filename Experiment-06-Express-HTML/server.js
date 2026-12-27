const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('<h1>Welcome to Express HTML Pages</h1><p>This is my first HTML page using Express.</p>');
});

app.get('/about', (req, res) => {
    res.send('<h1>About Us</h1><p>This is the About page.</p>');
});

app.get('/contact', (req, res) => {
    res.send('<h1>Contact Us</h1><p>Contact page using Express.js.</p>');
});

app.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});