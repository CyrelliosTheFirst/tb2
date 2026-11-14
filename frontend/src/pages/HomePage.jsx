import React from 'react'
import api from "../lib/axios";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from 'react-hot-toast';
import Navbar from '../components/Navbar'
import RateLimitedUI from '../components/RateLimitedUI';
import NoteCard from '../components/NoteCard';
import NotesNotFound from '../components/NotesNotFound';

const HomePage = () => {
  const [isRateLimited, setRateLimited] = useState(true);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const sendNotesLength = (notesLength) => {
    /* 1. Send NotesLength to sibling page: CreatePage.jsx */
  }

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");        
        console.log(res.data);
        setNotes(res.data);
        setRateLimited(false);
      } catch (error) {
          console.log("Error fetching notes:", error);
        if(error.response?.status == 429) {
          setRateLimited(true);
        } else {
          toast.error("Failed to load notes");
        }
      } finally{
        setLoading(false);
      }
    }
    fetchNotes();
  },[])

  return (    
    <div className="min-h-screen">      
      <Navbar notes={notes} setNotes={setNotes} sendNotesToHome={sendNotesLength}/>

      {isRateLimited && <RateLimitedUI />}

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading notes...</div>}
        
        {notes.length === 0 && !isRateLimited && <NotesNotFound />}

        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {notes.map((note) => (               
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}

          </div>
        )}
      </div>
    </div>
  )};

export default HomePage