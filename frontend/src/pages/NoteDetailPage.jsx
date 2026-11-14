import React from 'react'
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Link } from 'react-router';
import { LoaderIcon, PenSquareIcon} from 'lucide-react';
import { ArrowLeftIcon, Trash2Icon } from 'lucide-react';

import toast from 'react-hot-toast';
import api from "../lib/axios";

const NoteDetailPage = () => {
  const [note, setNote ] = useState(null);
  const [loading, setLoading ] = useState(true);
  const [saving, setSaving ] = useState(false);
  const [imageName, setImageName ] = useState(false);

  const navigate = useNavigate();
  
  const {id} = useParams();

  console.log({id});

  useEffect(() => {
    const fetchNote = async() => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);        
      } catch (error) {
        console.log("Error fetching note:", error);
        toast.error("Failed to fetch the note");
      } finally {
        setLoading(false);
      }
    }  

    fetchNote();
  }, [id]);

  console.log({note});

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully");
      navigate("/");
    } catch (error) {
      console.log("Error deleting note:", error);
      toast.error("Failed to delete the note");      
    }
  }

  const handleSave = async () => {    
    /* if (!note.title.trim() || !note.content.trim()) {
      toast.error("Title and content cannot be empty");
      return
    } */
        
    setSaving(true);
    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note updated successfully");
      navigate(`/note/${id}`, note);
    } catch (error) {
      if (error.response){
        if (error.response && error.response?.status === 429) {
          toast.error("Slow down!! You're updating notes too fast", {
              duration:4000,
              icon: "💀"
          })
        }
      }
      else {
        console.log("Error updating note:", error);
        toast.error("Failed to update the note");
      }
    } finally {
      setSaving(false);
    }
  }

  const ImageComponent3 = (imageName) => {  
    const imagePath = `/images/downloaded_image_${imageName}.jpg`;
    return (    
      <img src={imagePath} alt={`Dynamic image: ${imageName}`} />
    );
  }  

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl max-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Box
            </Link>
            <button onClick={handleDelete} className="btn btn-error btn-outline">
              <Trash2Icon className="h-5 w-5"/>
              Delete Jot
            </button>
          </div>

          <div className="card bg-base-100">
            <div className="card-body">
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder='Jot title'
                  className="input input-bordered"
                  value={note.title}
                  onChange={(e) => setNote({...note, title: e.target.value })}
                />                
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  className="textarea textarea-bordered h-32"
                  placeholder="Write your jot here..."
                  value={note.content}
                  onChange={(e) => setNote({...note, content: e.target.value })}
                />
              </div>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Image</span>
                </label>
                {ImageComponent3(note.imageName)}                
                <input
                  type="text"
                  placeholder='Jot image'
                  className="img input-bordered"
                  value={note.imageName}
                  onChange={(e) => setNote({...note, imageName: e.target.value })}
                />                
              </div>
                          

              <div className="card-actions justify-end">
                <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
                  <PenSquareIcon className="size-4" />
                  {saving ? 
                  'Saving...' :
                  'Save Changes'
                  }
              </button>
            </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default NoteDetailPage