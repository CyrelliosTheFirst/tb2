import React from 'react'
import { useState } from "react";
import { Link } from "react-router"
import { BoltIcon, CpuIcon, GemIcon, HdIcon, LogInIcon, PlusIcon, PlusSquareIcon } from "lucide-react";
import axios from 'axios';
import api from "../lib/axios";

const Navbar = ({}) => {
  const [jots, setJots] = useState([]);
  const [text, setText] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow">    
      <header className="bg-base-300 border-b border-base-content/10">
        <div className="mx-auto max-w-6xl p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl text-primary font-mono">Jotbox</h1>            
            <div className="find-section flex items-center gap-3">            
            </div>
            <div className="flex items-center gap-4">
              {
                !isLoggedIn ?
              <Link to={"/login"} className="btn btn-primary text-white">
                <LogInIcon className="size-5" />
                Log In
              </Link> :
              <Link to={"/create"} className="btn btn-primary text-white">
                <PlusIcon className="size-5" />
                New Jot
              </Link>
              }
              {/* {isLoggedIn ?
              <Link to={"/create"} className="btn btn-primary text-white">
                <PlusIcon className="size-5" />
                New Jot
              </Link> :
              <Link to={"/login"} className="btn btn-primary text-white">
                <PlusIcon className="size-5" />
                New Jot
              </Link>} */}
            </div>
          </div>
        </div>
      </header>
    </nav>
  )
}
export default Navbar