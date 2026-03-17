const {Registration,Login,profileimage} = require('../Controller/loginController');
const express = require('express');
const Routes = express.Router();
const {protected} = require('../uploads/protected');
const upload = require('../uploads/middleware');
const {body} = require('express-validator');

Routes.post('/register',[
    body('email') // check the 'email' field
    .trim()   // remove spaces around it
    .isEmail()  // check if it looks like umar@gmail.com
    .withMessage('Invalid Email Address'), // if wrong send this message

    body("password")
    .isStrongPassword({
        minLength: 8,
        minNumbers: 1,
        minLowercase: 1,
        minUppercase: 1,
        minSymbols: 1,
    })
    .withMessage('Password must be 8 character long including uppercase,lowercase,number and symbols'),
    
    body("name")
    .notEmpty()
    .withMessage("Username must required")
],
     Registration); // continue to controller if valid

Routes.post('/login',
    [
        body("email")
        .trim()
        .isEmail()
        .withMessage("Invalid Email Address"),

        body("password")
        .notEmpty()
        .withMessage("All Fields are Required")

    ]
    ,Login);
Routes.post('/profileimage', protected, upload.single('profileimage'), profileimage);
module.exports = Routes;


//upload.single("profileimage") → the form field name must be "profileImage" in the frontend.
//validationResult() → collects all validation errors and gives them back to us.
//body() = we will check the values user sends in req.body