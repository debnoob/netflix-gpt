import Header from "./Header";
import bg from "../assets/netflix-bg.jpg";
import { useState } from "react";

const Login = () => {
    const [isSignIn, setIsSignIn] = useState(true);
    const toggleSignIn = () => setIsSignIn(!isSignIn);
    return (
        <>
          <div>
        <Header/>
        
    
       
        
        <div className="absolute top-0 left-0 w-full min-h-full flex items-center justify-center" >
            <img src = {bg}  className="top-0 -z-10 bottom-0 left-0 right-0 absolute w-full h-full"></img>
       
        <div className = "relative w-120 h-150 p-12 bg-black/75 rounded-lg text-white">
        <form className="flex flex-col   " >
            <h1 className="font-bold text-4xl  m-5" >{isSignIn ? "Sign In" : "Sign Up"}</h1>
             {!isSignIn && <input className="w-full p-3 m-3 bg-gray-700" type="text" placeholder="Full Name"></input>}
            <input className="w-full p-3 m-3 bg-gray-700" type="text" placeholder="Email or mobile number">
            </input>
            <input className="w-full p-3 m-3 bg-gray-700" type="password" placeholder="Password">
            </input>
            <button className="m-4 p-4 bg-red-700 w-auto">{isSignIn ? "Sign In" : "Sign Up"}</button>
            <p className="cursor-pointer" onClick={toggleSignIn}>{isSignIn ? "New User? Sign up now." : "Already have an account? Sign in."}</p>

        </form>
        </div>
        </div>
        </div>
      
        </>
      
    );

}
export default Login