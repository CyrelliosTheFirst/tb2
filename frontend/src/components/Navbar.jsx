import React from 'react'
import { Link } from "react-router"
import { CpuIcon, PlusIcon } from "lucide-react";
import axios from 'axios';
import { useState } from "react";
import JotFind from './JotFind';

import api from "../lib/axios";



const Navbar = ({ sendJotsToHome }) => {
  const [jots, setJots] = useState([]);
  const [text, setText] = useState("");
  const loadJots_OLD = async (e) => {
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
    console.log("jots.length: " + jots.length);
  }

  // 1. Define the callback function in the parent
  const handleChildData = (data) => {
    setDataFromChild(data);
  };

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

  async function downloadImage(imageUrl, filename = 'downloaded_image.jpg') {
    try {
      const response = await fetch(imageUrl);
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

  async function postQueryImages() {
    try {
      var API_KEY = '58776470-d8003a1c05f29daf9fe9edcc3';
      var URL = "https://pixabay.com/api/?key="+API_KEY+"&q="+encodeURIComponent(text);
      console.log(" QUERY: " + text);
      const data = await getJsonData(URL);
      data.hits.forEach((hit) => {
        console.log(hit.id, hit.largeImageURL);
        //downloadImage(hit.largeImageURL);
        postQueryImage(hit.largeQueryURL);
        console.log("image downloaded",hit.largeImageURL)
      })
    } catch(error) {
      console.error("Failed to loop through JSON: ", error)
    }
  }

  async function postQueryImage(imageUrl, filename = 'downloaded_image.jpg') {
    try {
      const response = await fetch(imageUrl);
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

  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl text-primary font-mono">Jotbox</h1>
          
          <div className="find-section flex items-center gap-3">
            <JotFind text={text} setText={setText}/>
            <button className="btn btn-ghost" onClick={postQueryImages}>
              <CpuIcon className="size-5" />
              Load Jots
            </button>
          </div>

          <div className="flex items-center gap-4">          
          <Link to={"/create"} className="btn btn-primary text-white">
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