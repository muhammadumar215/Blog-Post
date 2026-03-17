//When users create accounts (with passwords), we never save their plain passwords in the database.
//If your database gets hacked, that would expose all passwords.
//So we hash passwords before saving them — turning them into unreadable text.

//User logs in → you verify password with bcrypt.
//You create a token with jsonwebtoken and send it to the user.
//The user sends that token with every request.
//You check if the token is valid → if yes, user is authenticated.

const userModel = require('../Models/loginmodels');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {validationResult, ExpressValidator} = require('express-validator');

const Registration = async (req,res) => {
    const errors =  validationResult(req); // validationResult(req) looks inside the request (req) and collects all the errors from those validation rules.
    if(!errors.isEmpty()){
        return res.status(400).json({success: false, Message: errors.array()[0].msg});
    }


    try{
    const{name,email,password} = req.body;
    if(!name || !email || !password){
        return res.status(400).json({success: false, Message: "All fields(name,email,password) are required"});
    }
    const emailexist = await userModel.findOne({email});
    if(emailexist){
        return res.status(400).json({success: false, Message: "Email is already exist"});
    }
    const hashpassword = await bcrypt.hash(password,10);// Each hash is unique, even if the passwords are the same.
    //                                                   //You can’t reverse it — only compare. 10 is the salt
    const registerUser = await userModel.create({
        name: name,
        email, email,
        password: hashpassword}

    );
    const token = jwt.sign(
        {id: registerUser._id}, // payload
        process.env.secretkey, // secretkey
        {expiresIn: "1h"}); // options
    registerUser.password=undefined;
    return res.status(201).json({registerUser,token});
}
catch(err){
    console.log("user registration failed", err);
    return res.status(500).json({success: false, Message: "Internal server error, please try again"});
}

}

const Login = async (req,res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({success: false, Message: errors.array()[0].msg});

    }


    try{
    const{email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({success: false, Message: "All fields(email,password) are login required"});
    }
    const userexist = await userModel.findOne({email});
    if(!userexist){
        return res.status(400).json({success: false, Message: "User is not found, please register first"});
    }
     const verifypassword = await bcrypt.compare(password,userexist.password);
     if(!verifypassword){
        return res.status(400).json({success: false, Message: "Incorrect password"});
     }
     const token = jwt.sign(
        {id: userexist._id},
        process.env.secretkey,
        {expiresIn: '1h'}
     );
     return res.status(201).json({
        id: userexist._id,
        name: userexist.name,
        email:userexist.email,
        profileimage: userexist.profileimage,
    token})

}
catch(err){
    console.log("user Login failed", err);
    return res.status(500).json({success: false, Message: "Internal server error, Please try again"})
}
}

const profileimage = async (req,res) => {
    try{
        const userexist = await userModel.findById(req.user);
        if(!userexist){
            return res.status(401).json({Error: "This user is not exist"});
        }
        if(req.file){
            userexist.profileimage = req.file.filename;
            await userexist.save();
        }
        return res.status(200).json({Message: "Profile image is uploaded", userexist});

    }
    catch(err){
        console.log("user profile image uploadation failed", err);
        return res.status(500).json({success: false, Message: "Profile image uploadation failed"});

    }
}

module.exports =  {Registration,Login,profileimage};