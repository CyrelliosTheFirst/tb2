import React from 'react'
import { Link } from 'react-router'
import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import { toast } from 'react-hot-toast';

import { formatDate} from "../lib/utils";
import api from '../lib/axios';
import JotImage from './JotImage';
import ImageDisplay from './ImageDisplay';


const JotCard = ({jot, setJots }) => {
    const handleDelete = async (e, id) => {
        e.preventDefault(); // get rid of navigation behavior
        
        if(!window.confirm("Are you sure you want to delete this jot?")) return;

        try {
            await api.delete(`/jots/${id}`);
            toast.success("jot deleted successfully");           
            setJots((prev) => prev.filter(jot => jot._id !== id)); // get rid of the deleted one
        } catch (error) {
            console.log("Error deleting jot:", error);
            toast.error("Failed to delete jot");
        }
    }
    
    return (        
        <Link to={`jot/${jot._id}`} 
            className="card bg-base-100 hover:shadow-lg transition-all 
            duration-200 border-t-4 border-solid border-[#6f00ff]">
            <div className="card-body">
                <div className="labeled-content grid">
                    <p className="text-2xl text-center text-base-content">{jot.title}</p>
                    <p className="text-center text-base-content/70 line-clamp-3">{jot.content}</p>
                    <div className="text-center size-fit bg-base-100 hover:shadow-lg 
                            transition-all duration-200 border-b-4 border-solid 
                            border-[#ffd001]">
                        {jot.imageName ?
                        jot.imageName && JotImage(jot.imageName) :
                        <ImageDisplay imageSource={jot.imageUrl}/>}</div>
                </div>                
                <div className="card-actions mt-auto flex flex-wrap content-end text-center justify-between">
                    <span className="text-sm text-base-content/60">{ formatDate(new Date(jot.createdAt)) }</span>
                    <div className="flex items-center gap-1">
                        <button className="btn btn-outline btn-xs">
                            <PenSquareIcon className="size-4" />
                        </button>
                        <button className="btn btn-ghost btn-xs text-error" onClick={(e) => handleDelete(e, jot._id)}>
                            <Trash2Icon className="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    )
};

export default JotCard