const mongoose = require("mongoose");
//Mongoose is a tool for Node.js that helps you talk to MongoDB easily. It lets you:

//Define schemas (the structure of your data)
//Define models (the object that talks to MongoDB)
//Validate and manage your data

const scheema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true
        },
        email:{
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true
        
        },
        profileimage:{
            type: String,
            default: ''
        }
    }
);

const model = mongoose.model('users', scheema);  // “Hey, there’s a collection called users, and each user has a name, email, password and image .”
module.exports = model;