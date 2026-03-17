import { useEffect, useState} from "react";
import api from "../services/api";
import style from '../Styling/my-style.module.css';
import Like from "./LIkes"; 
import Comment from './comment';

function  ShowpostPublically(){
    const[posts,setposts] = useState([]);
    useEffect( () =>{
        fetchposts();

    },[]);

   const fetchposts = async () => {
    try{
    const res = await api.get('/public');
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
                <div key={post._id} className={style.postCard}>
                    <h2 style={{color: "white", marginLeft: "220px"}}>{post.title}</h2>
                    <small className={style.blogauthor}>✍ { post.user.name}</small> <br />
                    {post.image && <img src={`http://localhost:3000/images/${post.image}`} alt="preview" className={style.blogimage} /> }
                    <p className={style.blogcontent}>{post.content}</p>

                    <Like postLike={post.like} postId={post._id} setposts={setposts} />
                    <br />
                    <Comment setposts={setposts} blogpostId={post._id} blogpostcomment={post.comment} blogpostowner={post.user}/>
                    
                </div>
                )))
                : (<p style={{color: "white", fontSize: "100px"}}>No post Available</p>

            )}

        </div>
    )
}

export default ShowpostPublically;