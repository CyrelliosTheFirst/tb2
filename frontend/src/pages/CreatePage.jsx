import React from 'react'
import { useState } from "react";
import { ArrowLeftIcon, PlusIcon } from "lucide-react"
import { Link, useNavigate } from "react-router";
import { toast } from "react-hot-toast";

import api from "../lib/axios";
import JotImage from '../components/JotImage';

const CreatePage = (jots) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageName, setImageName] = useState("");
  const [loading, setLoading] = useState(false);
  // const [jots, setJots] = useState([]);

  const navigate = useNavigate();  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    /* 
      if (!title.trim() || !content.trim()) {
      toast.error("All fields are required");
      return;
    } 
    */

    setLoading(true);
    try{
      await api.post("/jots", {
        title,
        content,
        imageName
      });
      toast.success("Jot created successfully");
      console.log(jots)
      // imageName=jots.length+1
      // console.log("in:" + imageName)
      navigate("/");
      
    } catch (error) {
      console.error("Error creating Jot", error);
      
      if (error.response){
        if (error.response && error.response?.status === 429) {
        toast.error("Slow down!! You're creating jots too fast", {
            duration:4000,
            icon: "💀"
        })
        } else if (error.response && error.response?.status === 500) {
        toast.error("Internal Server Error - Jot may be missing content", {
            duration:4000,
            icon: "☠️"
        })
        } else {
          toast.error("Failed to create jot");
        }
      } else {        
        toast.error("Slow down! You're creating jots too fast", {
            duration:4000,
            icon: "💀"
        })
      }
      return
    } finally {
      setLoading(false);      
    }    
  }

  return <div className="min-h-screen bg-base-200">
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Link to={"/"} className="btn btn-ghost mb-6">
          <ArrowLeftIcon className="size-5" />
          Back to Box
        </Link>
        
        <div className="card bg-base-100">
          <div className="card-body">
            <div className="mb-4 text-2xl text-center">Create New Jot</div>
            <form onSubmit={handleSubmit}>
              <div className="form-control mb-4">
                <span className="label-text text-2xl text-center">Title</span>
                <input
                  placeholder="Jot Title"
                  className="input input-bordered text-center"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  type="text"
                />
              </div>

              <div className="form-control mb-4">
                  <span className="label-text text-2xl text-center">Content</span>
                  <textarea
                    placeholder="Write your jot here..."
                    className="textarea textarea-bordered h-32 text-xl text-center"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
              </div>
              <div className="form-control mb-4 gap-2">

              <div className="form-control mb-4">                
                <span className="label-text text-2xl text-center">Image</span>
                <input
                  type="text"
                  placeholder='Jot Image'
                  className="input input-bordered mb-4 text-center text-xl text-white"
                  value={imageName}
                  onChange={(e) => setImageName(e.target.value)}
                />                
              </div>                                
                <div
                  className="bg-base-100 hover:shadow-lg transition-all duration-200
                    border-b-4 border-solid border-[#ffd001]">
                      {imageName && JotImage(imageName)}</div>
              </div>

              <div className="form-control mb-4">
                <div className="card-actions justify-end self-center">
                  <button type="submit" className="btn btn-primary text-white" disabled={loading}>
                    <PlusIcon className="size-5" />
                    { loading ? "Creating..." : "Create Jot" }
                  </button>
                </div>
              </div>
            </form>            
          </div>
        </div>
      </div>
    </div>
  </div>
}

export default CreatePage