import React, { useEffect } from 'react'
import { useState } from "react";
import { Link } from "react-router"
import { LogInIcon, PlusIcon,} from "lucide-react";
// import axios from 'axios';
import api from "../lib/axios";

import { useAuth } from '../context/AuthContext';

// import { useAuth } from "../context/AuthContext";

const Navbar = ({}) => {
  // const [jots, setJots] = useState([]);
  // const [text, setText] = useState("");
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  // const [user, setUser] = useState([]);

  // // 1. Runs once when the component first loads
  // useEffect(() => {
  //   checkIsLoggedIn()    
  // }, []);

  // async function checkIsLoggedIn() {
  //   try {
  //     console.log("checkIsLoggedIn start")
  //     const res = await api.get("/auths/me");
  //     setUser(res.data);
  //     if (res.status === 400) {
  //       setIsLoggedIn(true);        
  //       console.log("User is Logged In");
  //     } else {
  //       setIsLoggedIn(false);
  //       console.log("User is not logged in");
  //     }
  //     console.log("checkIsLoggedIn finish")
  //   } catch (error) {
  //     console.log("response status", error.response?.status)
  //     console.log("error checkIsLoggedIn", error)
  //   }
  // }
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow">    
      <header className="bg-base-300 border-b border-base-content/10">
        <div className="mx-auto max-w-6xl p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl text-primary font-mono">Jotbox</h1>            
            <div className="find-section flex items-center gap-3">            
            </div>
            <div className="flex items-center gap-4">
              
              {!user ?
              <Link to={"/login"} className="btn btn-primary text-white">
                <LogInIcon className="size-5" />
                Log In
              </Link> :
              <Link to={"/create"} className="btn btn-primary text-white">
                <PlusIcon className="size-5" />
                New Jot
              </Link>}
              <span>{user ? `Signed in as ${user.email}` : "Guest"}</span>
              {user && (
                <button onClick={logout} type="button">
                  Log Out
                </button>
              )}
            </div>
          </div>
        </div>
      </header>
    </nav>
  )
}
export default Navbar