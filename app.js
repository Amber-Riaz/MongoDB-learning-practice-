const express = require('express');
const app = express();


const userModel = require('./usermodel');

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/create', (req, res) => {
    res.send('create route!');
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});