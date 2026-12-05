import { ArrowLeftIcon, KeyIcon, LogInIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import { AuthProvider } from '../context/AuthContext'
import Register from '../components/Register'

const RegisterPage = () => {
  return (
    <div>
        <div>
            <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            Back to Box
            </Link> 
            <AuthProvider>
                <Register/>
            </AuthProvider>
        </div>
        <div className="flex justify-center mt-20">            
            <Link to={"/login"} className="btn btn-ghost mb-6">
                <LogInIcon className="size-5" />
                Login
            </Link> 
        </div>
    </div>    
  )
}

export default RegisterPage   