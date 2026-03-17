import { createContext,useState } from "react";

export const Authcontext = createContext();

export function AuthProvider({children}){ //It wraps your whole app (or some part of it).
                                            //It gives all child components access to the login info.
                                            // <Authprovider>
                                            //      <App />
                                            //  </Authprovider>
                                            //Now every component inside <App /> can use this shared Auth data.
    const[user,setUser] = useState(
        JSON.parse(localStorage.getItem('user')) || null); // 

    const login = (data) => {
        setUser(data);
        localStorage.setItem('user', JSON.stringify(data));
    }

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    }


    return(
        <div>
           <Authcontext.Provider value={{user,login,logout,setUser}}>
            {children}
              
           </Authcontext.Provider>
        </div>
    )
}