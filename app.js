const express = require('express');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

// Middleware to parse URL-encoded bodies (as sent by HTML forms)
app.use(express.urlencoded({ extended: false }));

//Temporary storage
const users = [];

// "/" route -> form
app.get('/', (req, res) => {
    res.render('index');
});

//handle form submission
app.post('/add-user', (req, res) => {
    const username = req.body.username;

    if (username){
        users.push(username);
    }
    res.redirect('/users');
});

// "/users" route -> list of users
app.get('/users', (req,res) => {
    res.render('users', {
        users: users
    });
});

app.listen(3003, () => {
    console.log('Server is running on port 3003');
});