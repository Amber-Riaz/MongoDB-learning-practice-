const express = require('express');
const app = express();


const userModel = require('./usermodel');

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/create', async (req, res) => {
   let createdUser =await userModel.create({
        name: 'John Doe',
        email: 'john@gmail.com',
        age: 30
    });
    res.send(createdUser);
});

app.get('/update', async (req, res) => {
   let updatedUser =await userModel.findOneAndUpdate({name:'John Doe'},{
        name: 'John smith'
    }, {new:true});
    res.send(updatedUser);
});

app.get('/read', async (req, res) => {
   let users =await userModel.find();
    res.send(users);
});


app.get('/readOne', async (req, res) => {
//    let user =await userModel.findOne({name:'John smith'});
   let user =await userModel.find({name:'John smith'});
    res.send(user);
});

app.get('/delete', async (req, res) => {
   let user =await userModel.findOneAndDelete({name:'John smith'});
    res.send(user);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});