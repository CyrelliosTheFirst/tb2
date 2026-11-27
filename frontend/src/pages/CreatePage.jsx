import React, { useEffect } from 'react'
import { useState } from "react";
import { ArrowLeftIcon, PlusIcon, TheaterIcon } from "lucide-react"
import { Link, useNavigate } from "react-router";
import { toast } from "react-hot-toast";

import api from "../lib/axios";
import JotImage from '../components/JotImage';
import ImageDropdown from '../components/ImageDropdown';
import JotDropdownLocal from '../components/JotDropdownLocal';
import JotCheckbox from '../components/JotCheckbox';
import ImageDisplay from '../components/ImageDisplay';
import JotDropdownURL from '../components/JotDropdownURL';

// import JotDropdown from '../components/JotDropdown_old';

const CreatePage = (jots) => {
  // const [jots, setJots] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageName, setImageName] = useState("");
  const [loading, setLoading] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [imageUrl, setUrl] = useState("");
  const [urlList, setUrlList] = useState([]);

  async function getUrls() {
    try {      
      const res = await api.get("/images");
      console.log("images: ", res.data)
      setUrlList(res.data);
    } catch (error) {
      console.error("Error getting Images", error);
    }
  }
  
  // 2. Runs once when the component first loads
  useEffect(() => {
    getUrls()
  }, []);


  // const testImage = "https://pixabay.com/get/g4c93b67c9b7899bbd3ba178bbe8db65cc63e8b8debc3d4e63789e1aa89e30098d077f40a24e5df3fe5e709667c8d6fe42b8dbd751b5411edb8c1abd50206e80d_1280.jpg"
  const fileCount = Object.keys(import.meta.glob("/images/*")).length - 2;

  // 1. Grab all images in src/images eagerly
  const imageModules = import.meta.glob('/images/*.{png,jpg,jpeg,svg,webp}', {
    eager: true,
    import: 'default',
  });

  // 2. Convert the object into a clean array of { name, url }
  const imageList = Object.entries(imageModules).map(([path, imageUrl]) => {
    const filename = path.split('/').pop(); // e.g., "logo.png"
    // console.log("filename: " + filename)

    const fixNameL = filename.split(")")[0];
    const fixNameR = fixNameL.split("(")[0];
    
    return {filename, imageUrl }
    // return { filename, url };
  });
  

  const navigate = useNavigate();  
  const handleSubmit = async (e) => {
    e.preventDefault();
   
    setLoading(true);
    try{
      // console.log("title",      title)
      // console.log("content",    content)
      // console.log("imageName",  imageName)
      // console.log("imageUrl",   imageUrl)
      // const newJot = new Jot({title, content, imageName, imageUrl})
      // console.log("newJot: ", newJot)
      const res = await api.post("/jots", {
        // newJot
        title,
        content,
        imageName,
        imageUrl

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
                  
                  <div className="form-control mb-4 gap-1 text-center">
                    <div>
                      <JotCheckbox
                        className="quick-check"                      
                        isChecked={isChecked}
                        onCheckboxChange={setIsChecked}
                        label="Use URL:"
                      />  
                      <input 
                        className="input input-bordered w-full"
                        onChange={(e) => setUrl(e.target.value)}
                      />
                    </div>



                    <div className="flex items-center justify-center gap-1">
                      <span className="">Preferred Jot Images:</span>
                      <span className="">
                        <select
                          className="text-right text-lg select-bordered border-2 rounded-lg"
                          value={imageUrl}
                          onChange={(e) => setUrl(e.target.value)}>
                          {urlList.map((image, index) => (               
                            <JotDropdownURL
                            key={image._id}
                            image={image}
                            index={index}
                            />
                          ))}
                        </select>
                      </span> 
                    </div>
                    
                    <div className="image-parent flex items-center justify-center gap-1">
                      <div>Local:</div>                      
                    <JotDropdownLocal imageName={imageName} setImageName={setImageName}/>                    
                    <div className="image-count-child">
                         {!imageName ? <p>of 0</p> : <p>{"of "+ fileCount}</p>}                      
                    </div>
                    </div>

                    <div>{isChecked ?
                      <div
                        className="bg-base-100 hover:shadow-lg transition-all duration-200
                          border-b-4 border-solid border-[#ffd001]">                                              
                        {ImageDisplay(imageUrl)}
                      </div> : 
                      <div 
                        className="bg-base-100 hover:shadow-lg transition-all duration-200
                          border-b-4 border-solid border-[#ffd001]">
                        {imageName && JotImage(imageName)}
                      </div>}
                    </div>

                  </div>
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