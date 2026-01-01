import Header from "./Header";
import bg from "../assets/netflix-bg.jpg";
import { useRef, useState } from "react";


const Login = () => {
    const [isSignIn, setIsSignIn] = useState(true);
    const toggleSignIn = () => setIsSignIn(!isSignIn);
    const email = useRef(null);
    const password = useRef(null);
    const fullname = useRef(null);
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if(!isSignIn){
            await  fetch('http://localhost:3000/register', {
            method: 'POST',
            body: JSON.stringify({

                email: email.current.value,
                password: password.current.value,
                fullname : fullname.current.value,
            }),
            headers : {
                'Content-Type' : 'application/json'

            }

        })

        }
        else{
            await fetch('http://localhost:3000/login',{
                method : 'POST',
                body : JSON.stringify({
                    email : email.current.value,
                    password : password.current.value,
                }),
                headers : { 'Content-Type' : 'application/json'}
            })
        }
       
        // Add form submission logic here
       

    }
    
    return (
        <>
          <div>
        <Header/>
        
    
       
        
        <div className="absolute top-0 left-0 w-full min-h-full flex items-center justify-center" >
            <img src = {bg}  className="top-0 -z-10 bottom-0 left-0 right-0 absolute w-full h-full"></img>
       
        <div className = "relative w-120 h-150 p-12 bg-black/75 rounded-lg text-white">
        <form className="flex flex-col   " onSubmit={handleSubmit}>
            <h1 className="font-bold text-4xl  m-5" >{isSignIn ? "Sign In" : "Sign Up"}</h1>
             {!isSignIn && <input ref={fullname} className="w-full p-3 m-3 bg-gray-700" type="text" placeholder="Full Name"></input>}
            <input ref={email} className="w-full p-3 m-3 bg-gray-700" type="text" placeholder="Email or mobile number">
            </input>
            <input ref={password} className="w-full p-3 m-3 bg-gray-700" type="password" placeholder="Password">
            </input>
            
            <button className="m-4 p-4 bg-red-700 w-auto" type = "submit">
                {isSignIn ? "Sign In" : "Sign Up"}</button>
            <p className="cursor-pointer" onClick={toggleSignIn}>{isSignIn ? "New User? Sign up now." : "Already have an account? Sign in."}</p>

        </form>
        </div>
        </div>
        </div>
      
        </>
      
    );

}
export default Login