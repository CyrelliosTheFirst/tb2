import { ArrowLeftIcon, KeyIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import Login from '../components/Login'
import { AuthProvider } from '../context/AuthContext'

const LogInPage = (setIsLoggedIn) => {
  return (
    <div>
        <div>
            <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            Back to Box
            </Link> 
            <AuthProvider>
                <Login/>
            </AuthProvider>
        </div>
        <div className="flex justify-center mt-20">            
            <Link to={"/register"} className="btn btn-accent mb-6">
                <KeyIcon className="size-5" />
                Login
            </Link> 
        </div>
    </div>    
  )
}

export default LogInPage   