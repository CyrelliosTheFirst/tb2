import { ArrowLeftIcon, KeyIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const LogInPage = (setIsLoggedIn) => {
  return (
    <div>
        <Link to={"/"} className="btn btn-ghost mb-6">
          <ArrowLeftIcon className="size-5" />
          Back to Box
        </Link> 
        <form className="flex flex-col text-center gap-3 mt-4 m-8">
            Username
            <input className="input input-bordered text-center"
                type="text">
            </input>
            Password
            <input className="input input-bordered text-center"
                type="password">                
            </input>
            <button className="btn btn-primary mt-4">
                Log In
            </button>
        </form>
        <div className="flex justify-center mt-20">            
            <Link to={"/register"} className="btn btn-accent mb-6">
                <KeyIcon className="size-5" />
                Register
            </Link> 
        </div>
    </div>    
  )
}

export default LogInPage   