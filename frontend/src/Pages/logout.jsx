import { Authcontext } from "../Authantication/Context";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import style from '../Styling/my-style.module.css';

function Logout(){
    const {logout} = useContext(Authcontext);
    const navigate = useNavigate();
    const handlelogout = () => {
        logout();
        navigate('/login');

    }
    return(
        <button className={style.sidebarbutton} onClick={handlelogout}>LogOut</button>
    )
}

export default Logout;