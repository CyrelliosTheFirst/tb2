import { BringToFront } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router';
import api from '../lib/axios';
import { AuthProvider } from '../context/AuthContext';
import Login from '../components/Login';
import Register from '../components/Register';
import Navbar from '../components/Navbar';


const LoginPage = () => {  
  return (
    <div id="LoginPage" className="">
      {/* <div className="flex flex-col items-center gap-4 m-10">        
        <input className="input input-bordered text-center" type="text" placeholder="Email"></input>
        <input className="input input-bordered text-center" type="password" placeholder="Password"></input>
        <button type="button" onClick={handleClick}>
          Click Me
        </button>
        <button className="btn btn-primary" type="button" onClick={handleClick}>Login</button>
      </div> */}
      <AuthProvider>
        <Navbar/>
        <Register/>              
      </AuthProvider>
    </div>
  )
}

export default LoginPage