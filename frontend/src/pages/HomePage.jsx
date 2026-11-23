import React from 'react'
import api from "../lib/axios";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from 'react-hot-toast';

import Navbar from '../components/Navbar'
import RateLimitedUI from '../components/RateLimitedUI';
import JotCard from '../components/JotCard';
import JotsNotFound from '../components/JotsNotFound';

const HomePage = () => {
  const [isRateLimited, setRateLimited] = useState(true);
  const [jots, setJots] = useState([]);
  const [loading, setLoading] = useState(true);

  const sendJotsLength = (jotsLength) => {
    /* 1. Send JotsLength to sibling page: CreatePage.jsx */
  }

  useEffect(() => {
    const fetchJots = async () => {
      try {
        const res = await api.get("/jots");        
        console.log(res.data);
        setJots(res.data);
        setRateLimited(false);
      } catch (error) {
          console.log("Error fetching jots:", error);
        if(error.response?.status == 429) {
          setRateLimited(true);
        } else {
          toast.error("Failed to load jots");
        }
      } finally{
        setLoading(false);
      }
    }
    fetchJots();
  },[])

  return (    
    <div className="min-h-screen">      
      <Navbar jots={jots} setJots={setJots} sendJotsToHome={sendJotsLength(jots.length)}/>

      {isRateLimited && <RateLimitedUI />}

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading jots...</div>}
        
        {jots.length === 0 && !isRateLimited && <JotsNotFound />}

        {jots.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {jots.map((jot) => (               
              <JotCard key={jot._id} jot={jot} setJots={setJots} />
            ))}

          </div>
        )}
      </div>
    </div>
  )};

export default HomePage