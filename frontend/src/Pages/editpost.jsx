import { useState,useContext,useEffect } from "react";
import api from '../services/api';
import {Authcontext} from '../Authantication/Context';
import '../Styling/pageStyle.css';
import style from '../Styling/my-style.module.css';
import {useParams} from 'react-router-dom';

function EditPost(){
    const[title, setTitle] = useState('');
    const[content, setContent] = useState('');
    const[image,setImage] = useState(null)
    const[preview, setPreview] = useState('');
    const[message, setMessage] = useState('');
    const{id} = useParams();
    const {user} = useContext(Authcontext);
    const token = user?.token;

    useEffect( () => {
        const fetchdata = async () => {
            const res = await api.get('/showblog', {
                headers: {Authorization: `Bearer ${token}`}
            });
            const getBlogPost  = res.data.find(p => p._id===id);
            if(getBlogPost) {
                setTitle(getBlogPost.title);
                setContent(getBlogPost.content);
                const imageURL =  getBlogPost.image? `http://localhost:3000/images/${getBlogPost.image}`: ''
                //setPreview(getBlogPost.image? `http://localhost:3000/images/${getBlogPost.image}`: '' );
                setPreview(imageURL);
                console.log("Preview image URL:", imageURL);
            }}
            fetchdata();
        },[id]);

        const handleform = async (e) => {
            e.preventDefault();
        const token = user?.token;
        const formData = new FormData();
        formData.append("title", title);
        formData.append("content", content);
        formData.append("image", image);
        try{
            const res = await api.put(`/editpost/${id}`,
                 formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data"}
                });
                setMessage("Blog post updated successfully");
        }
        catch(err){
            setMessage('Blog post Updated failed');
        }
        }

        



    return(
        <div style={{textAlign: "center"}} >
            <h1 className={style.blogheading}>Edit your Blog Post</h1>
            <form onSubmit={handleform}>
                <input className={style.createPostinputfield}
                   type = "text"
                   value={title}
                   placeholder="title..."
                   onChange={e => setTitle(e.target.value)} /> <br/> <br/>
                <textarea className= {style.createPosttextarea}
                   type = "text"
                   value={content}
                   placeholder="content..."
                   onChange={e => setContent(e.target.value)} /> <br/> <br/>

                {preview && <img src={preview} alt='preview' width='200px' /> } <br /> <br />
                <div className={style.chooseeditfile}>
                <label htmlFor="fileInput" className={style.choosefileLabel}>
                    Browse.....
                </label>
                <input 
                   type = "file"
                   id="fileInput"
                   className={style.choosefileInput}
                   onChange={(e) => setImage(e.target.files[0])}/>
                {<span>{image?.name}</span>}
                    </div> 
                    <br/> <br/>

                   
                <button type="submit">Update</button>
                <p color="white">{message}</p>
                
            </form>
        </div>
    )
}

export default EditPost;




  /*When you use an <input type="file">, the browser opens a file picker dialog (so the user can select files from their computer).
  Once a file is selected, the <input> element automatically stores information about it in a special property:
👉 input.files
 This is a FileList object, which is like an array containing the selected files
 FileList {
  0: File { name: "photo.png", size: 25438, type: "image/png", ... },
  length: 1
} */
