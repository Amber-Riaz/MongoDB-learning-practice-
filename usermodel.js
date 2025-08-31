const mongoose = require('mongoose');

mongoose.connect(`mongodb://localhost:27017/mydatabase`, {
    useNewUrlParser: true,});

    // , it defines the structure of the document and accept an object
const userSchema = new mongoose.Schema({
    name: String,   
    email: String,
    age: Number
});

// model is a class with which we construct documents
module.exports = mongoose.model('User', userSchema);