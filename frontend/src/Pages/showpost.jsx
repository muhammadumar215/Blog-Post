import { useEffect, useState ,useContext } from "react";
import api from "../services/api";
import { Authcontext } from "../Authantication/Context";
import {useNavigate } from "react-router-dom";
import style from '../Styling/my-style.module.css';
import Like from "./LIkes";
import Comment from "./comment";
import DeleteComment from "./deletecomment";
function  Showpost(){
    const[posts,setposts] = useState([]);
    const navigate = useNavigate();
    const {user} = useContext(Authcontext);
    useEffect( () =>{
        fetchposts();

    },[]);

   const fetchposts = async () => {
    try{
        const token = user?.token;
    const res = await api.get('/showblog',{
        headers: {Authorization: `Bearer ${token}`}
    }
    );
    const postData = Array.isArray(res.data)? res.data : res.data.data;
    setposts(postData);
    }
    catch(err){
        console.log(err);

    }}

    return(
        <div>
            <h1 className={style.blogheading}>All Blog Posts</h1>
            {Array.isArray(posts) && posts.length > 0?(  
           posts.map( (post) => (
                <div key={post._id}>
                    <h2 style={{color: "white", marginLeft: "70px"}}>{post.title}</h2>
                    <small className={style.blogauthor}>✍ { post.user.name}</small> <br />
                    {post.image && <img src={`http://localhost:3000/images/${post.image}`} alt="preview" className={style.blogimage} /> }
                    <p className={style.blogcontent}>{post.content}</p>
                    <Like setposts={setposts} postId={post._id} postLike={post.like} />
                    <br />
                    <Comment setposts={setposts} blogpostId={post._id} blogpostcomment={post.comment} blogpostowner={post.user}/>
                    <button onClick={() => navigate(`/editpost/${post._id}`)}>Update Blog</button>
                </div>
                )))
                : (<p>No post Available</p>

            )}

        </div>
    )
}

export default Showpost;