import { useContext, useState} from "react";
import { Authcontext } from "../Authantication/Context";
import '../Styling/pageStyle.css';
import styles from '../Styling/my-style.module.css';
import { Link,useNavigate } from "react-router-dom";
import Sidebar from "./sidebar";

function Login(){
    const[email,setemail] = useState('');
    const [password,setPassword] = useState('');
    const[error, setError] = useState('');
    const {login} = useContext(Authcontext); 
    const naviagate = useNavigate();
    
    async function getLogin(e){
        e.preventDefault();

        if(!email.trim() || !password.trim()){
            setError("All Fields Are Required");
            return;
        }

        const emailpattern =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailpattern.test(email)){
            setError("Please enter a valid email (e.guser@gmail.com)");
            return;
        }



        try{
        const res = await fetch('http://localhost:3000/login',{
            method: 'POST',
            headers: {'content-type': 'application/json'},
            body: JSON.stringify({email,password}),
        });
         const data = await res.json();
         console.log("server response", data);
         if(!res.ok){
            throw new Error(data.message || "Invalid email or password.");
         }
         login(data);
         naviagate('/Dashboard');

    }
    catch(err){
        console.log("something went wrong",err.message);
        setError(err.message);
    }
}

    

    return(
        <div className={styles.loginContainer}> 
            <form onSubmit={getLogin}>
                <input className={styles.border}
                   type="email"
                   value={email}
                   placeholder="ali@gmail.com"
                   onChange={(e) => setemail(e.target.value)} />
                   <br />
                   <br />
                <input className={styles.border}
                   type="password"
                   value={password}
                   placeholder="password"
                   onChange={(e) => setPassword(e.target.value)} />
                   <br />
                   <br />

                   {error && <p style={{color: "red", fontSize: "14px"}}> {error} </p>}

                   <button type="submit">Login</button>
                   <p style={{color: "white"}}>
                      Dont't have account? {" "}
                       <Link to='/register' style={{textDecoration: "underline", color: "#ff0000ff"}}>
                       Sign Up
                       </Link> |
                    </p>
            </form>
        </div>
    )
}
export default Login;