const express = require('express');
const app = express();
const PORT = 3000;

// This helps the server read data from the HTML form
app.use(express.urlencoded({ extended: true }));

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Handle a POST request (when the user clicks submit)
app.post('/greet', (req, res) => {
    const name = req.body.username;
    res.send(`<h1>Hello, ${name}! Your backend is working!</h1>`);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});