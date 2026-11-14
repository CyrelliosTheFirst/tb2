import React from 'react'
import { Link } from "react-router"
import { CpuIcon, PlusIcon } from "lucide-react";
import axios from 'axios';
import { useState } from "react";
import api from "../lib/axios";

const Navbar = ({ sendNotesToHome }) => {
  const [notes, setNotes] = useState([]);

  const loadJots = async (e) => {
    e.preventDefault();
    try{
      var url = 'https://www.memedroid.com'
      
      console.log("Jots loading1:");
      fetch(url) // Replace with your desired URL/endpoint
      .then(response => {
        // Check for HTTP errors (e.g., 404 Not Found, 500 Server Error)
        if (!response.ok) {
          throw new Error('HTTP error! status: ' + response.status);
        }
        console.log("Fetch response:", response);
        console.log("Response status:", response.status);
        
        // Parse the response body as JSON
        return response.json();
      })
      .then(data => {
        // Work with the parsed JSON data here
        console.log(data);
      })
      .catch(error => {
        // Handle network errors (e.g., DNS failure, connection refused) or errors thrown above
        console.error('Fetch error:', error);
      });

      console.log("Jots loadingA:");
      try {
        // The fetch call itself
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json(); // Parse the JSON response
        console.log(result)
      } catch (error) {
        console.log(error)
      } finally {
        //console.log(result)
      }

      console.log("Jots loadingB:");
      // Make a GET request      
      axios.get(url, 
        { 
          headers : {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Accept': 'application/json'
          }         
        })
        .then(response => {
          console.log(response.data);
        })
        .catch(error => {
          console.error('Error fetching data:', error);
        });


      /* console.log("Jots loadingC:");
      const response = await axios(url,
        {
          mode: 'cors',
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'            
          }
        }
      )
      .then(res => { 
        console.log("Fetch response:", res); 
        console.log("Response status:", res.status);
        return res
      } )      
      .then(data => { console.log("Fetch data:", data) })
      .catch(err => { console.error("Fetch error:", err) }); */
      
      /* console.log("Headers:", response.headers);       */
      /* const data = await response;
      console.log("Response:", response);
      console.log("Jots loaded:", data); */

    } catch (error) {
      console.error("Error loading jots:", error);
    }
    console.log("notes.length: " + notes.length);
  }

  // 1. Define the callback function in the parent
  const handleChildData = (data) => {
    setDataFromChild(data);
  };
 

  async function downloadAllImagesFromPage() {
    try {
      const response = await api.get("/images/download", { responseType: "blob" });
      const downloadUrl = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "memedroid-images.zip";
      link.click();
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch (error) {
      console.error("Could not download images:", error);
      window.alert("Could not download the images. Check the backend logs for details.");
    }
  }

  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl text-primary font-mono">Jotbox</h1>        
          {/* <h1 className=" text-3xl text-primary font-mono">Jots</h1> */}
          <button className="items-center btn btn-ghost" onClick={(e) => loadJots(e)}>
            <CpuIcon className="size-5" />
            Load Jots
          </button>
          <button className="items-center btn btn-ghost" onClick={downloadAllImagesFromPage}>
            <CpuIcon className="size-5" />
            Load Jots2
          </button>    
          <div className="flex items-center gap-4">          
          <Link to={"/create"} className="btn btn-primary text-purple-900">
            <PlusIcon className="size-5" />
            New Jot
          </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar