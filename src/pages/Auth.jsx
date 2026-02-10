
import { FaServer } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

 const Auth = () => {
   const navigate = useNavigate();
   const [isLogin, setIsLogin] = useState(true);
  return (
    <div className='flex items-center justify-center h-screen'>
      <div className='w-full max-w-xl mx-auto p-12 shadow'>
        <div onClick={()=>navigate('/')} className='flex items-center justify-center gap-2
         mb-12 mx-auto cursor-pointer'>
           <FaServer className="text-primary text-2xl"/>
           <span className="text-3xl text-dark font-bold">
           ElitHosting</span>
        </div>
        <h1 className="text-3xl text-dark font-bold text-center">
        {isLogin ? "Sign In" : "Sign up"} 
        </h1>

        {/* Full Name field */}
        {
          !isLogin &&
          <div className="mb-4">
           <label className="block mb-2 text-dark/80">
           Full Name</label>
           <input 
            className='w-full px-6 py-2 border border-primary 
            rounded outline-none placeholder:text-sm 
            placeholder:text-dark/50'
            placeholder="Enter your name"
            type="text"
           />
        </div>
        }

        {/* Email Field */}
        <div className="mb-4">
           <label className="block mb-2 text-dark/80">
           Email Address</label>
           <input 
            className='w-full px-6 py-2 border border-primary 
            rounded outline-none placeholder:text-sm 
            placeholder:text-dark/50'
            placeholder="Enter email address"
            type="email"
           />
        </div>
        {/* password field */}
        <div className="mb-4">
           <label className="block mb-2 text-dark/80">
            Password</label>
           <input 
            className='w-full px-6 py-2 border border-primary 
            rounded outline-none placeholder:text-sm 
            placeholder:text-dark/50'
            placeholder="Enter Password"
            type="password"
           />
        </div>

        {/* conformation password part */}
        {
          !isLogin && 
          <div className="mb-4">
           <label className="block mb-2 text-dark/80">
            Confirm Password</label>
           <input 
            className='w-full px-6 py-2 border border-primary 
            rounded outline-none placeholder:text-sm 
            placeholder:text-dark/50'
            placeholder="Enter confirm password"
            type="password"
           />
        </div>
        }

        {/* Forget and Remember field */}
        {
         isLogin && 
         <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <input 
              className="w-4 h-4 rounded"
              type="checkbox"
            />
            <span>Remember Me</span>
          </div>
          <a href="#" className="text-primary hover:underline
          font-semibold">
            Forgat Password
          </a>
        </div>
        }
        

        {/* Login Button */}
        <button className="w-full bg-primary text-white
        font-semibold px-6 py-2.5 rounded cursor-pointer">Login</button>
        <p className="text-dark font-semibold text-center mt-2">
          {isLogin ? "Have no account yet?" :
           "You already have an account"}
          
          <span onClick={()=>setIsLogin(!isLogin)} className="text-primary font-bold hover:underline
          cursor-pointer ml-2">
          {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  )
}

export default Auth;
