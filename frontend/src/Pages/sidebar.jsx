import { useContext, useState } from "react";
import { Authcontext } from "../Authantication/Context";
import style from '../Styling/my-style.module.css';
import { useNavigate } from "react-router-dom";
import Logout from "./logout";
import api from '../services/api';

function Sidebar(){
    const[image,setImage] = useState('');
    const[preview,setPreview] = useState('');
    const {user,setUser} = useContext(Authcontext);
    const[menuopen, setMenuopen] = useState(false);
    const userData = user;
    const navigate = useNavigate();

    if (!user) {
    return (
      <div className={style.sidebardiv}>
        <p style={{ color: "red" }}>No user logged in</p>
      </div>
    );
  }

  const handlePorfileimage = async (e) => {
    if (!image) {
    alert("Please choose an image before updating!");
    return;
  }
    e.preventDefault();
    const formData = new FormData();
    formData.append('profileimage', image);
    try{
    const token = user?.token;
    const res = await api.post('/profileimage', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
     
    });
    const updateprofile = res.data.userexist;
    setUser(prev => ({
      ...prev,
      profileimage: updateprofile.profileimage
    }))
     localStorage.setItem("user", JSON.stringify({
      ...user,
      profileimage: updateprofile.profileimage
    }));
    e.target.reset();
    setImage('');
  }
  catch(err){
    console.log(err);
  }
  }

  const handlechange = (e) => {
    const file = e.target.files[0];
    if(!file)
      return;
    setImage(file);
    const temporaryBlogUrl = URL.createObjectURL(file); // MAKE A TEMPORARY LINK TO SHOW IMAGE
    setPreview(temporaryBlogUrl);
  }



    return(
      <>
      <button onClick={() => setMenuopen(!menuopen)} className={style.menuButton}>☰</button>
        
        <div className={`${style.sidebardiv} ${menuopen ? style.open : ""}`}>
            {<img src={preview? preview 
                       : user?.profileimage? `http://localhost:3000/profileimage/${user?.profileimage}`
                       :"https://cdn-icons-png.flaticon.com/512/149/149071.png"}  
            alt="profileimage" className={style.image} /> }
  
 
           <form onSubmit={handlePorfileimage} className={style.fileLabel}>
            <label htmlFor="fileInput" className={style.fileLabel}>
                Choose Profile Image
            </label>
            <input
               type="file"
               id="fileInput"
               onChange={handlechange}
               className={style.fileInput} /> 
               
            <button type="submit" className={style.updateBtn}>Update</button>
            </form>


            <h3>{userData?.name}</h3>
            <p style={{fontSize: "14px", color: "red"}}>{userData?.email}</p>
            
            <div style={{marginTop: '30px', width: "100%"}}>
            <button onClick={() => navigate('/createpost')} className={style.sidebarbutton}>Create Blog</button>
            <button onClick={() => navigate('/showpost')}  className={style.sidebarbutton}>Show My Blog</button>
            <button className={style.sidebarbutton}>Edit Blog</button>
            <button onClick={() => navigate('/deletepost')} className={style.sidebarbutton}>Delete Blog</button>
            <Logout />
                </div>
            </div>
            </>
           
    )
}
export default Sidebar;
    
//e.target is your <form>.
//e.target.reset() clears all inputs inside that form (including file input).