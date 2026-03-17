import { Authcontext } from "../Authantication/Context";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import style from '../Styling/my-style.module.css';
import DeleteComment from "./deletecomment";



function Comment({setposts, blogpostId, blogpostcomment,blogpostowner}){
    const {user} = useContext(Authcontext);
    const navigate = useNavigate();
    const[comment,setComment] = useState('');

    const handlecomment = async (BlogPostId) => {
        const token = user?.token;
        if(!token || !user){
            alert("please login first");
            navigate('/login');
        }
        try{
        const token = user?.token;
        const res = await api.post(`/comment/${BlogPostId}`,
            {text: comment}, // body
            {
                headers:{Authorization: `Bearer ${token}`}
            }
         );

         setposts(prev => prev.map(
               BlogPost => BlogPost._id === BlogPostId?
                {...BlogPost, comment: res.data.Comment}
                : BlogPost 
         ));
         setComment('');

        }
        catch(err){
            console.log(err);
        }
    }


    return(
        <div>
            <h3 style={{color: "white"}}>Comments</h3>
                    <div>
                    {Array.isArray(blogpostcomment) && blogpostcomment.length>0? ( 
                        blogpostcomment.map((currentelement) => ( 
                           <div 
                           key={currentelement._id}
                           className={style.commentRow}>
                            <strong style={{color: "white"}}>{currentelement.text}</strong>
                            {/*<strong style={{color: 'red'}}>{currentelement.user.name}</strong>*/}
                            {(user?.id === currentelement?.user._id || user?.id === blogpostowner?._id) && (
                            <DeleteComment setpost={setposts} BlogPostId={blogpostId} commentId={currentelement._id} />)}
                           </div> 
                    ))
                    ) 
                     :(<p style={{ color: "white",  fontSize: '16px'}}>No comments yet.</p> )
                     }
                        </div>

                         
                          

            <h3 style={{color: "white"}}> </h3> 
                   <input className={style.comment}
                      type="text"
                      placeholder="Write a comment...."
                      value={comment}
                      onChange={ (e) => setComment(e.target.value)}
                       />
                    <button className={style.commentButton} onClick={() => handlecomment(blogpostId)}>Post</button>

                </div>
    )
}

export default Comment;