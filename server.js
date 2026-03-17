const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = express();
const Routes = require('./Router/userrouter');
const postRoute = require('./Router/postRoutes');
const cors = require("cors");
const path = require('path');

dotenv.config();

//Middleware = function that runs whenever someone visits your server.
//use() is a method that registers middleware — a function that handles requests.
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(Routes);
app.use(postRoute);
app.use('/images', express.static(path.join(process.cwd(),'uploads')));
app.use('/profileimage', express.static(path.join(process.cwd(),'uploads')));




mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("Mongo db connected successfully");
    app.listen(3000, () => {
        console.log("server is running on http://localhost:3000");
    })

})
.catch( () => {
    console.log("Mongodb connection is failed",err);

})



//images' (the path prefix)
//This means:
//“Any HTTP request that starts with /images should be handled by the middleware we provide.”