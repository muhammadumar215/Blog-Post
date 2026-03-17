import { useState,useEffect,useContext } from "react";
import api from '../services/api';
import {Authcontext} from '../Authantication/Context';
import style from '../Styling/my-style.module.css';


function GetProfile(){
    const[User, setUser] = useState('{}');
    const[blog, setBLOG] = useState([]);
    const[image,setImage] = useState(null);
    const[preview, setPreview] = useState('');
    const{user} = useContext(Authcontext);
    const token = user?.token;

    useEffect( () => {

        const fetchdata = async () => {
            try{
            const res = await api.get('/profile',
                {
                    headers:{Authorization: `Bearer ${token}`}
                })
            setUser(res.data);
            const profiledata = res.data;
            setPreview(profiledata.profileimage? `http://localhost:3000/profileimage/${profiledata.profileimage}`: ''); 
    }
        
    catch(err){

    }
};
   if(token){
    fetchdata();
   }

},[token]);

    const showblog = async () => {
        try{
        const res = await api.get('/showblog', 
            {
                headers: {Authorization: `Bearer ${token}`}
            });
            const blogpost = Array.isArray(res.data)? res.data : res.data.data;
            setBLOG(blogpost); 
        }
        catch(err){

        }  

    }
    const handleform  = async (e) => {
        e.preventDefault();
        try{
        const formData = new FormData();
        formData.append("profileimage", image);
       const res = await api.post('/profileimage', formData, {
        headers:{
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
        }
    });
    const updateprofile = res.data.userexist; 
    console.log(res.data);
    setPreview(updateprofile.profileimage? `http://localhost:3000/profileimage/${updateprofile.profileimage}`: '')
   setUser({
        ...user,
        profileimage: res.data.userexist.profileimage,
      });

  }


  catch(err){

  }

    }
//Update context so image shows immediately
      

    return(
        <div>
            {preview && <img src={preview} alt='profilepic' className={style.image} />}

            <form onSubmit={handleform}>
            <input
               type="file"
               name="profileImage"
               onChange={(e) => setImage(e.target.files[0])} />
               <button type="submit">Update</button>
               </form>


            <h1>{User.name}</h1>
            <h2>{User.email}</h2>


             <h3 style={{ marginTop: "30px" }}>📝 My Posts</h3>
               <button onClick={showblog}>Show Blog Post</button>
                {Array.isArray(blog) && blog.length > 0?(
                blog.map( (blogpost) => (
                    <div key={blogpost._id}>
                        <h1>{blogpost.title}</h1><br />
                        <p>{blogpost.content}</p> <br />

                        {blogpost.image && <img src= {`http://localhost:3000/images/${blogpost.image}`} alt="preview" width= '300px'/> } 

                        <small>{blogpost.user.name}</small>
                          </div> )))
                        :(<p>No post Available</p>) 
            }

        </div>
    )
}

export default GetProfile;

/* Ah! Array.isArray is a JavaScript built-in function that checks whether a value is an array.
 It returns true if it is an array, and false if it’s not. */

 
/*When you use an <input type="file">, the browser opens a file picker dialog (so the user can select files from their computer).
  Once a file is selected, the <input> element automatically stores information about it in a special property:
👉 input.files
 This is a FileList object, which is like an array containing the selected files
 FileList {
  0: File { name: "photo.png", size: 25438, type: "image/png", ... },
  length: 1
} */