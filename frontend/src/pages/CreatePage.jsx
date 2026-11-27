import React from 'react'
import { useState } from "react";
import { ArrowLeftIcon, PlusIcon, TheaterIcon } from "lucide-react"
import { Link, useNavigate } from "react-router";
import { toast } from "react-hot-toast";

import api from "../lib/axios";
import JotImage from '../components/JotImage';
import ImageDropdown from '../components/ImageDropdown';
import JotDropdown from '../components/JotDropdown';
import JotCheckbox from '../components/JotCheckbox';

// import JotDropdown from '../components/JotDropdown_old';

const CreatePage = (jots) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageName, setImageName] = useState("");
  const [loading, setLoading] = useState(false);
  // const [jots, setJots] = useState([]);
  
  const fileCount = Object.keys(import.meta.glob("/images/*")).length - 2;

  // 1. Grab all images in src/images eagerly
  const imageModules = import.meta.glob('/images/*.{png,jpg,jpeg,svg,webp}', {
    eager: true,
    import: 'default',
  });

  // 2. Convert the object into a clean array of { name, url }
  const imageList = Object.entries(imageModules).map(([path, url]) => {
    const filename = path.split('/').pop(); // e.g., "logo.png"
    // console.log("filename: " + filename)

    const fixNameL = filename.split(")")[0];
    const fixNameR = fixNameL.split("(")[0];
    
    return {filename, url }
    // return { filename, url };
  });
  
  const navigate = useNavigate();  
  const handleSubmit = async (e) => {
    e.preventDefault();
   
    setLoading(true);
    try{
      await api.post("/jots", {
        title,
        content,
        imageName
      });
      toast.success("Jot created successfully");
      console.log(jots)      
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
            <div className="mb-4 text-3xl font-bold text-center">Create New Jot</div>
            <form onSubmit={handleSubmit}>
              <div className="form-control mb-4">
                <span className="label-text text-2xl text-center">Title</span>
                <input
                  placeholder="Jot Title"
                  className="input input-bordered text-lg text-center"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  type="text"
                />
              </div>

              <div className="form-control mb-4">
                  <span className="label-text text-2xl text-center">Content</span>
                  <textarea
                    placeholder="Write your jot here..."
                    className="textarea h-12 textarea-bordered text-lg text-center"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
              </div>
              <div className="form-control mb-4 gap-2">
              <div className="form-control mb-4 gap-1">                
                <span className="label-text text-2xl text-center">Image</span>

                <div className="textarea textarea-bordered rounded-lg">                  
                  <div className="image-parent flex items-center justify-center gap-3 text-center mb-4">
                    <JotDropdown imageName={imageName} setImageName={setImageName}/>
                    <span className="text-center image-count-child">                      
                      <span className="text-center text-lg">
                        {!imageName ? <p>of 0</p> : <p>{"of "+ fileCount}</p>}
                      </span>
                    </span>                  
                  </div>
                  <div className="form-control mb-4">
                    <JotCheckbox/>
                    <input disabled
                    className="input input-bordered">
                    </input>
                  </div>
                  <div                
                    className="bg-base-100 hover:shadow-lg transition-all duration-200
                      border-b-4 border-solid border-[#ffd001]">
                        {imageName && JotImage(imageName)}</div>
                  </div>                
                </div>
                
                <div className="form-control mb-4">
                  <div className="card-actions justify-end self-center">
                    <button type="submit" className="btn btn-primary text-white" disabled={loading}>
                      <PlusIcon className="size-5" />
                      { loading ? "Creating..." : "Create Jot" }
                    </button>
                  </div>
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