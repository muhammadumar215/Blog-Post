const postModel = require("../Models/postModel");
const User = require("../Models/loginmodels");

const loginUser = async (req,res) => {
    try{
    const getUser = await User.findById(req.user);
    if(!getUser){
        return res.status(401).json({Message: "User is not exist"})
    }
    return res.json(getUser);
}
catch(err){
    return res.status(500).json({Error: "Fetching post data failed"},err.message);
}
}


const getUserBlog = async (req,res) => {
    try{
        const data = await postModel.find({user: req.user}).populate('user','name');
        return res.json(data);

    }
    catch(err){
        console.error(err);
        return res.status(500).json({Error: "Fetching post data failed"},err.message);

    }

}

const getAllUserBlog = async (req,res) => {
    try{
    const data = await postModel.find().populate('user','name').populate("comment.user", "name");;
    return res.json(data);
    }
    catch(err){
        console.log(err.message);
        return res.status(500).json({Message: "Fetching All User Blog failed"}, err.message);
    }

}


 
const addPost = async (req,res) => {// // async (req, res) => { ... } → the function that runs after the file upload and authentication.
    try{
    const {title, content} = req.body;
    if(!title || !content){
        return res.status(400).json({Error: "Please fill all the fields"});
    }
    const image = req.file? req.file.filename: null;
    const data = await postModel.create({
        user: req.user,
        title: title,
        content: content,
        image: image
    })
    return res.status(201).json(data); 
}
catch(err){
    return res.status(500).json({Error: "Creating blog post failed"},err);


}
}

const editPost = async (req,res) => {
    try{
        const {_id} = req.params;
        const postexist = await postModel.findById(_id);
        if(!postexist){
            return res.status(404).json({Message: "This Blog is not exist"});
        }
        if(postexist.user._id.toString() !== req.user){
            return res.status(401).json({Message: "Not Authincated user"});
        }
        postexist.title = req.body.title || postexist.title;
        postexist.content = req.body.content ||  postexist.content;
        if(req.file){
            postexist.image = req.file.filename || postexist.image;
        }
        const updated = await postexist.save();
        return res.json(updated);
        }
    catch(err){
        return res.status(500).json({Message: "Blog Post Updation Failed",error: err.message});

    }
}


const DeletePost = async (req,res) => { 
    try{
    const{_id} = req.params;
    const deletepost = await postModel.findByIdAndDelete(_id);
    if(!deletepost){
        return res.status(500).json({message: 'Post is not found'});
    }
    return res.json("post deleted successfully");
 
}
catch(err){
    return res.status(500).json({Error: "Creating blog post failed"},err);


}
}

const likePost = async (req,res) => {
    try{
    const userId = req.user;
    const BlogPostId = req.params.id;
    const BlogPostExist = await postModel.findById(BlogPostId);
    if(!BlogPostExist){
        return res.status(400).json({Message: "This Blog Post is not exist"})
    }
    if(BlogPostExist.like.includes(userId)){
        BlogPostExist.like = BlogPostExist.like.filter(id => id.toString() !== userId );
        await BlogPostExist.save();
        return res.status(200).json({Message: "Like removed", Like: BlogPostExist.like.length});
    }

    BlogPostExist.like.push(userId);
    await BlogPostExist.save();
    return res.status(200).json({Message: "Like Created", Like: BlogPostExist.like.length});
}
catch(err){
    console.log(err);
    return res.status(500).json({ERROR: "Like enter and removing failed", err});
}

}

const addComment = async (req,res) => {
    try{
    const {text} = req.body;
    const userId = req.user;
    const BlogPostId = req.params.id;
    if(!text){
        return res.status(400).json({Message: "Comment text is required"});
    }
    const BlogPostExist = await postModel.findById(BlogPostId);
    if(!BlogPostExist){
        return res.status(400).json({Message: "This Blog Post is not exist"});
    }
    BlogPostExist.comment.push({
        user: userId,
        text
    })
    const saveData = await BlogPostExist.save(); // .save() return the save document.
    const populatedata =  await saveData.populate("comment.user" , "name");
    return res.status(200).json({Message: "Comment created successfully", Comment: populatedata.comment})
}
catch(err){
    console.log(err);
    return res.status(500).json({Message: "Comment adding failed", err});
}
}

const deleteComment = async (req,res) => {
    try{
        const userId = req.user; // it is string id
        if(!userId){
            return res.status(400).json({success: false, Message: "User token is not found"});
        }
        const {BlogPostId,commentId} = req.params;
        const BlogPostExist = await postModel.findById(BlogPostId);
        if(!BlogPostExist){
            return res.status(400).json({success: false, Message: "This Blog is not exist"});
        }
        const CommentExist =  BlogPostExist.comment.id(commentId);
        if(!CommentExist){
            return res.status(400).json({success: false, Message: "This comment is not exist"})
        }
        if(CommentExist.user.toString() !== userId.toString() && BlogPostExist.user._id.toString() !==userId.toString() ){
            return res.status(400).json({success: false , Message: "You are not Authorize to delete this comment!"});
        }
        CommentExist.deleteOne();
        await BlogPostExist.save(); 
        return res.status(200).json({success: true, Message: 'Comment deleted successfully',Comments: BlogPostExist.comment});

    }
    catch(err){
        console.log("DELETE COMMENT ERROR: ", err);
        return res.status(500).json({success: false, Message: "Comment Deletion Failed"});
    }
}

module.exports = {getUserBlog,addPost,editPost, DeletePost, loginUser, getAllUserBlog,likePost, addComment, deleteComment};


/*Name of the form field to process. Returns middleware that processes a single file associated with the given form field.
=> The Request object will be populated with a file object containing information about the processed file. {req .file}
after the upload, multer gives you this object:

req.file = {
  fieldname: "image",
  originalname: "cat.png",
  encoding: "7bit",
  mimetype: "image/png",
  destination: "uploads/",
  filename: "1698765432100-cat.png",
  path: "uploads/1698765432100-cat.png",
  size: 30291
}; */

// array.filter(...) Loop through array and keep only items that match the condition
// .save() returns a saved document, not a query.
//populate() only works on queries or when you explicitly call await doc.populate(...)
// So .save().populate(...) is invalid — because .save() doesn’t return something that supports .populate() chaining.
