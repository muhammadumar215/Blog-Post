import { Authcontext } from "../Authantication/Context";
import { useContext } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import style from '../Styling/my-style.module.css';

function Like({setposts,postId,postLike}){
     const navigate = useNavigate();
        const {user} = useContext(Authcontext);
         



        
        const handlelikes = async (BlogPostId) => {
            console.log('User token', user?.token )
            if(!user?.token || !user){
                alert("please login or signup first")
                navigate('/login');
        }
        try{
            const token= user?.token;
            const res = await api.post(`/like/${BlogPostId}`, {}, {   // axios.post(url, data, config);
                headers: {Authorization: `Bearer ${token}`}
            });
            console.log(res.data);

            setposts(prev => 
                   prev.map(Blogpost => Blogpost._id === BlogPostId?
                     {...Blogpost, like: res.data.Like}
                     : Blogpost
                    ));
        }
        catch(err){
            console.log(err);
        }

    }
    return(
    <div>
        <button className={style.likebutton} onClick={() => handlelikes(postId)}>Like👍</button>
        <span style={{color: "white", marginLeft: "10px"}}>
            {Array.isArray(postLike)? postLike.length: postLike || 0} Like👍
                </span> 
    </div>
    )
}

export default Like; 