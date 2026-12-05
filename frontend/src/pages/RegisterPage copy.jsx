import React from 'react'
import Register from '../components/Register'
import { Link } from 'react-router'
import { ArrowLeftIcon, LogInIcon } from 'lucide-react'
import { AuthProvider } from '../context/AuthContext'

const RegisterPage = () => {
  return (
    <div>
        <Link to={"/"} className="btn btn-ghost mb-6">
        <ArrowLeftIcon className="size-5" />
        Back to Box
        </Link> 
        <div>
          <AuthProvider>
            <Register/>
          </AuthProvider>
        </div>
        <div className="flex justify-center mt-20">
          <Link to={"/login"} className="btn btn-ghost mb-6">
          <LogInIcon className="size-5" />
          Log In
          </Link> 
        </div>
    </div>
  )
}

export default RegisterPage