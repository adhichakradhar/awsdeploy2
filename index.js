const express = require('express');
const path = require('path');
const pug = require('pug');

var app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.get('/home', (req, res) => {
    const subject = [
        'AWS',
        'devops',
        'docker',
        'kubernetes',
        'terraform',    
    ];
    // pass the array as "subject" so the template can access it
    res.render('sample', { subject });

});


app.listen(4000, () => {
    console.log("http://localhost:4000/home");
});