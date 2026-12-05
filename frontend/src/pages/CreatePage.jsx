import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from "react-router";
import { ArrowLeftIcon, CpuIcon, PlusIcon, TheaterIcon } from "lucide-react"
import { toast } from "react-hot-toast";
import api from "../lib/axios";

import JotCheckbox from '../components/JotCheckbox';
import JotLoadImages from '../components/JotLoadImages';
import JotClearImages from '../components/JotClearImages';
import JotSelect from '../components/JotSelect';
import ImageDisplay from '../components/ImageDisplay';

const CreatePage = (jots) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageName, setImageName] = useState(""); // This state is for the selected image name from the dropdown
  const [imagePath, setimagePath] = useState("");
  const [urlList, setUrlList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isChecked, setIsChecked] = useState(false);  // JotCheckbox state for URL input
  const [text, setText] = useState("");

  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");

  const [loadingImages, setLoadingImages] = useState(true);

  // 1. Runs once when the component first loads
  useEffect(() => {
    loadImages()    
  }, []);

  async function loadImages() {
    try{
      setLoadingImages(true);
      // const res = api.get("/images");
      // const images = res.data;
      // setImages(images);
      const res = await api.get("/images");
      
      const images = res.data;
      setImages(images);
      console.log("images loaded:", images );

      if (images) {
        setSelectedImage(images[0]?.imageUrl || ''); // Automatically select the first image once loaded  
      } else {
        console.log("No images found");
      }
      
      // if (images.length > 0) {    // Automatically select the first image once loaded
      //   const stillExists = images.some((item) => item.imageURL === selectedImage);
      //   if (!selectedImage || !stillExists) {
      //     console.log("selectedImage is empty or no longer exists in images, setting to first image");
      //     setSelectedImage(images[0].imageURL);
      //     console.log("selectedImage set to first image:", images[0].imageURL);
      //   } else {
      //     setSelectedImage('');   // Clear selection if no images are available
      //  }
      // }
      // window.location.reload()
    }
    catch (error) {
      console.error("Error getting Images", error);
    } finally {
      setLoadingImages(false);
    }
  }

  async function getJsonData(url) {
    try {
      const response = await fetch(url);
      // Check if the HTTP status is 200-299
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }      
      const data = await response.json();
      //console.log(data);

      return data;
    } catch (error) {
      console.error("Failed to fetch JSON:", error);
    }
  }

  async function downloadImage(imagePath, filename = 'downloaded_image.jpg') {
    try {
      const response = await fetch(imagePath);
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      // Create a temporary anchor element to trigger the download
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Download failed:', error);
    }
  }

  async function downloadAllImagesFromQuery() {
    try {
      var API_KEY = '58776470-d8003a1c05f29daf9fe9edcc3';
      var URL = "https://pixabay.com/api/?key="+API_KEY+"&q="+encodeURIComponent(text);
      console.log(" QUERY: " + text);
      const data = await getJsonData(URL);
      data.hits.forEach((hit) => {
        console.log(hit.id, hit.largeImageURL);
        downloadImage(hit.largeImageURL);
        console.log("image downloaded",hit.largeImageURL)
      })
    } catch(error) {
      console.error("Failed to loop through JSON: ", error)
    }
  }

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function postQueryImages() {    
    try {
      var API_KEY = '58776470-d8003a1c05f29daf9fe9edcc3';
      var URL = "https://pixabay.com/api/?key="+API_KEY+"&q="+encodeURIComponent(text);
      // console.log(" QUERY: " + text);
      const data = await getJsonData(URL);      
      await data.hits.map((hit) => {
        postQueryImage(hit.largeImageURL);
      })

      console.log("pixabay data:",data)
      toast.success("Images loaded successfully");
      
      await wait(100);
      await loadImages(); // Reload images after loading
      // await useEffect();
      // useEffect();
      // window.location.reload();
    } catch(error) {
      console.error("Failed to loop through JSON: ", error)
    }
  }

  async function postQueryImage(imagePath) {
    try {
      console.log("imagePath", imagePath)
      await api.post("/images", 
        { 
          imageUrl: imagePath
        }
      );
    } catch (error) {
      console.error("Error creating Image", error);

       if (error.response){
        if (error.response && error.response?.status === 429) {
          toast.error("Slow down!! You're loading images too fast", {
              duration:4000,
              icon: "💀"
          })        
        }
      }
    }
  }

  async function deleteImages() {
    try {
      await api.delete("/images/");
      console.log("All images cleared");
      toast.success("All images cleared successfully");
      await wait(100);
      await loadImages(); // Reload images after loading
      // await useEffect();      
      // window.location.reload();
    } catch (error) {
      console.error("Error clearing Images", error);
      toast.error("Failed to clear images");

      if (error.response){
        if (error.response && error.response?.status === 429) {
          toast.error("Slow down!! You're clearing images too fast", {
              duration:4000,
              icon: "💀"
          })        
        }
      }


    }
  }

  const navigate = useNavigate();  
  const handleSubmit = async (e) => {
    e.preventDefault();
   
    setLoading(true);
    try{      
      const res = await api.post("/jots", {
        // newJot
        title,
        content,
        imageName: imageName,
        imageUrl: selectedImage || imagePath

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
                  type="text"/>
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
                      <div className="flex items-center justify-center gap-3">
                        <JotLoadImages text={text} setText={setText} postQueryImages={postQueryImages}/>
                        <JotClearImages text={text} setText={setText} deleteImages={deleteImages}/>
                      </div>
                      <div className="flex items-center justify-center gap-1">
                        <span className="">Preferred Jot Images:</span>

                        {/* // Prevent rendering partial/empty options while fetching */}
                        
                        {loadingImages ? (
                          <span className="text-sm text-gray-500">Loading images...</span>
                        ) : (
                          <span className="">                          
                            <JotSelect loadingImages={loadingImages} images={images} selectedImage={selectedImage} setSelectedImage={setSelectedImage}/> 
                          </span>
                        )}
                      </div>
                      <div
                        className="bg-base-100 hover:shadow-lg transition-all duration-200
                          border-b-4 border-solid border-[#ffd001]">
                        <ImageDisplay imageSource={selectedImage}/>
                      </div>
                      <div>
                        <JotCheckbox
                          className="quick-check"                      
                          isChecked={isChecked}
                          onCheckboxChange={setIsChecked}
                          label="Use URL"
                        />  
                        {isChecked ? 
                        <input 
                          className="input input-bordered w-full"
                          onChange={(e) => setSelectedImage(e.target.value)}
                        /> : <p></p>}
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