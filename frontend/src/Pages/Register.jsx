import { useState } from "react";
import { useContext } from "react";
import { Authcontext } from "../Authantication/Context";
import '../Styling/pageStyle.css';
import styles from '../Styling/my-style.module.css';
import { Link,useNavigate } from "react-router-dom"; // get navigation function
function Register(){
    const[name,setName] = useState('');
    const[email,setemail] = useState('');
    const [password,setPassword] = useState('');
    const {login} = useContext(Authcontext);
    const[error,setError] = useState('');
    const navigate = useNavigate(); // prepare to navigate programmatically
    
    async function getReg(e){
        e.preventDefault();

        //check empty fields
        if(!name.trim() || !email.trim() || !password.trim()){
            setError('All Fields Are Required');
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailPattern.test(email)){
            setError("Please ENTER A VALID EMAIL (e.g user@gmail.com)");
            return
        }

        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if(!passwordPattern.test(password)) {
            setError("Password must have at least 8 characters, including uppercase, lowercase, number, and symbol.");
            return;
        } 

        try{
        const res = await fetch('http://localhost:3000/register',{
            method: 'POST',
            headers: {'content-type': 'application/json'},
            body: JSON.stringify({name,email,password}),
        });
         const data = await res.json();
         console.log("server response", data);
         if(!res.ok){
            throw new Error (data.message || "Registration Failed");
         }
         login(data);
         navigate('/Dashboard'); // move user to Create Post page after success
    }
    catch(err){
        console.log("something went wrong",err.message);
        alert(err.message);
    }
 }



    return(
        <div className={styles.loginContainer}> 
            <form onSubmit={getReg}>
                <input className={styles.border}
                   type="text"
                   value={name}
                   placeholder="Username..."
                   onChange={(e) => setName(e.target.value)} />
                   <br />
                   <br />
                <input  className={styles.border}
                   type="email"
                   value={email}
                   placeholder="ali@gmail.com"
                   onChange={(e) => setemail(e.target.value)} />
                   <br />
                   <br />
                <input  className={styles.border}
                   type="password"
                   value={password}
                   placeholder="p"
                   onChange={(e) => setPassword(e.target.value)} />
                   <br />
                   <br />

                {error && <p style={{color: "red", fontSize: "14px"}}>{error}</p>}

                   <button type="submit">Register</button>
                   <p style={{color: 'white'}}>
                    Already have an account? {" "}
                    <Link to='/login' style={{textDecoration: "underline", color: '#ff0000ff'}} >
                    Login
                    </Link> |
                   </p>
            </form>
        </div>
    )
}
export default Register;

/*let name = "   ";
console.log(!name.trim());
Step-by-step:
name.trim() → "" (empty string)
In JavaScript, "" is falsey

!false → true

✅ Result → true

That means: “The trimmed name is empty.”*/