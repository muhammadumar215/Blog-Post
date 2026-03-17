const { text } = require("express");
const mongoose = require("mongoose");

const postschema = new mongoose.Schema({
    user:{                          //<= this is the field name 
        type: mongoose.Schema.Types.ObjectId,
        ref: "users", // this is the collection name
        required: true
},
    title:{
        type: String,
        required: true
    },
    content:{
        type: String,
        required: true
    },
    image:{
        type: String
    },

    like:[
        {
            type: mongoose.Schema.Types.ObjectId, // // Why likes is an array? Because multiple users can like a post, so we need to store multiple user IDs → that means an array
            ref: "users"
        }
    ],
    comment:[
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "users"
            },
            text: {
                type: String
            },
            CreatedAt:{
                type: Date,
                default: Date.now
            }
        }
    ]

},
    {timestamps: true}

);

const postModel = mongoose.model('post', postschema);
module.exports = postModel;






//Unlike SQL databases (like MySQL), MongoDB stores data in documents instead of tables.
//What is ObjectId?

//In MongoDB, every document automatically gets an _id — a unique key that looks like:(egasgmj4gagagaaghagahjkhfjk).
//When you want to link one document to another, you store that _id. So if a user creates a post, we can store the user’s _id
// inside the post document:
//You’re creating a relationship:
//Each Post belongs to one User.
//This is how MongoDB handles {one-to-many relationships} — one user can have many posts, but each post references just one user.
//ref: "user" The ref tells Mongoose which collection this ObjectId refers to.