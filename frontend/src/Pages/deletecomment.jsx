import { useState,useContext,useEffect,useRef} from "react";
import { Authcontext } from "../Authantication/Context";
import api from "../services/api";
import style from '../Styling/my-style.module.css';

function DeleteComment({setpost, BlogPostId, commentId}){
    const {user} = useContext(Authcontext);
    const token = user?.token;
    const[open,setOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect( () => {
      function handleClickOutside(event){
        if(menuRef.current && !menuRef.current.contains(event.target)){
          setOpen(false);
        }

      }
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);

    },[])



    const handledeletecomment = async () => {
        try{
            const res = await api.delete(`/deletecomment/${BlogPostId}/${commentId}`,{
                headers: {Authorization: `Bearer ${token}`}
            });
            
            setpost(prev => 
                     prev.map((BlogPost) =>
                                BlogPost._id === BlogPostId
                               ?{...BlogPost, comment: BlogPost.comment.filter(c => c._id !== commentId)}
                              :BlogPost ));

        }
        catch(err){
            console.log(err);
        }

    }
    return(
        <div ref={menuRef}>
            <button onClick={() => setOpen(!open)} className={style.removedefaultButton}> ... </button>
             {open && (
        <div className={style.dropdown}>
          <button onClick={handledeletecomment} style={{border: 'none', background: 'none', color: 'red', cursor: 'pointer'}}>
            Delete
          </button>
        </div>
      )}
        </div>
    )
}

export default DeleteComment;