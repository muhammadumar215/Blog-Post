const express = require("express");
const Routes = express.Router();
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const upload = require('../uploads/middleware');
const {protected} = require('../uploads/protected');

const {addPost,editPost,DeletePost, loginUser, getUserBlog, getAllUserBlog, likePost, addComment, deleteComment} = require('../Controller/postContoller');

dotenv.config();



Routes.get('/public', getAllUserBlog);
Routes.get('/showblog', protected, getUserBlog);
Routes.post('/createpost', protected,upload.single('image') ,addPost);
Routes.put('/editpost/:_id', protected, upload.single('image'), editPost);
Routes.delete('/deletepost/:_id',protected,DeletePost);
Routes.get('/profile', protected, loginUser );
Routes.post('/like/:id', protected, likePost);
Routes.post('/comment/:id', protected,addComment );
Routes.delete('/deletecomment/:BlogPostId/:commentId',protected,deleteComment );

module.exports = Routes;

