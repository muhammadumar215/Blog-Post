import { Authcontext } from "../Authantication/Context";
import { useState,useContext } from "react";
import api from "../services/api";
import style from '../Styling/my-style.module.css';

function CreatePost(){
    const[title, setTitle] = useState('');
    const[content,setContent] = useState(' ');
    const[message, setMessage] = useState('');
    const[image, setImage] = useState(null);
    const[error, setError] = useState('');
    const {user} = useContext(Authcontext);

    
    const HandleCreate = async (e) => {
        e.preventDefault();
        if(!title.trim() || !content.trim()){
            setError("Title and Content Both are Required");
            return;
        }
        const allowedTypes = ["image/jpg", "image/jpeg", "image/png"];
        if(!allowedTypes.includes(image?.type)){
            setError("Only jpg, jpeg, and png files are allowed");
            return;
        }

    const token = user?.token; //Get the token property from the user object if user exists — otherwise, return undefined.”
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("image", image);
    try{
    const res = await api.post(
        '/createpost',
        formData,
        { headers: { Authorization: `Bearer ${token}` }}
    );
    setMessage('User created successfully');
    console.log(res.data);
    
}
catch(err){
    setMessage(err.response?.data?.message || "Failed to create post");

}
    }

    return(
        <div className={style.createPostContainer}>

            <form onSubmit={HandleCreate}>
                <h1 style={{fontFamily: "sans-serif", color: "white"}}>Create Blog</h1>
                <input className={style.createPostinputfield} 
                   type="text"
                   placeholder="title..."
                   value={title}
                   onChange={ (e) => setTitle(e.target.value)} />
                   <br />
                <textarea  className={style.createPosttextarea}
                   type="text"
                   placeholder="content..."
                   value={content}
                   onChange={(e) => setContent(e.target.value)} />
                   <br />

                 <div className={style.choosefile}>
                   <label htmlFor="fileInput" className={style.choosefileLabel}>
                    Browse File...
                   </label>
                   <input
                     type="file"
                     id="fileInput"
                     className={style.choosefileInput}
                     onChange={ (e) => setImage(e.target.files[0])} />
                     <span>{image?.name}</span>
                         </div>
                         <br />
                    {error && <p style={{color: "red", fontFamily: "sans-serif", fontSize: "14px"}}>{error}</p>} 
                   <button type="submit" className={style.likebutton}>Create Post</button>
            </form>
            <p style={{fontSize: "10px", color: "white"}}>{message}</p>
        </div>
    )
}

export default CreatePost;