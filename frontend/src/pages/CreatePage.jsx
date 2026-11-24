import React from 'react'
import { useState } from "react";
import { ArrowLeftIcon, PlusIcon, TheaterIcon } from "lucide-react"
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
  
  const fileCount = Object.keys(import.meta.glob("/images/*")).length;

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
  
  const setImageNameClean = (newName) => {
    console.log("imageName: " + imageName);
    console.log("newName: " + newName);
    
    const fixNameL = newName.split("(")[0];
    console.log("fixName (Left):  " + fixNameL);

    const fixNameR = fixNameL[1].split(")");
    console.log("fixName (Right): " + fixNameR);

    const fixName = fixNameR[0];    
    console.log("fixName : " + fixName);

    setImageName(fixName);        
    console.log("imageName (End): " + (imageName))

    return fixName;
  }
  
  function ImageDropdown() {
    const [selectedUrl, setSelectedUrl] = useState(imageList[0]?.url || '');
    
    return (
      <div>
        <select
          value={imageName}
          onChange={(e) => setImageNameClean(e.target.value)}
        >
          <option value="" disabled>Select an image</option>

          {imageList.map((img, index) => (
            <option key={img.filename} value={img.url}>
              {index}
            </option>
            
          ))}
          <option>13</option>
        </select>

        {/* Optional: Preview the selected image */}
        {selectedUrl && (
          <div style={{ marginTop: '1rem' }}>
            <img src={imageName} alt="Selected preview" width={200} />
          </div>
        )}
      </div>
    );
  }
  
  // const imageNameHasValue = () => {
  //   if (imageName == null) {
  //     imageNameHasValue = False
  //   }
  //   else {
  //     imageNameHasValue = True
  //   }
  //   return imageNameHasValue
  // }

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
                  <div className="image-parent text-center">
                    <div className="text-center image-count-child">
                      {/* {imageNameHasValue + " of " + fileCount}  */}
                      <div className="text-center">
                        {!imageName ? <p>Select Image</p> : <p>{parseInt(imageName, 10) + 1 + " of " + fileCount}</p>}
                      </div>
                      </div>
                  </div>
                {/* <input
                  type="text"
                  placeholder='Jot Image'
                  className="input input-bordered mb-4 text-center text-xl text-white"
                  value={imageName}
                  onChange={(e) => setImageName(e.target.value)}
                /> */}
                {/* <div className="text-center">
                  <label htmlFor="image-select">Choose a fruit: </label>
                  <select
                    id="fruit-select"
                    className="text-center"
                    value={imageName}
                    onChange={(e) => setImageName(e.target.value)}
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                  </select>

                  <p>Selected: {imageName}</p>
                </div> */}
                {/* <ImageDropdown/> */}

                <select
                  value={imageName}
                  onChange={(e) => setImageName(e.target.value)}
                >
                  <option value="" disabled>Select an image</option>
                  {imageList.map((img, index) => (
                    <option key={img.filename} value={index}>
                      {index}
                    </option>                    
                  ))}
                </select>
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