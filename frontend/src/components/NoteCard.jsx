import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import { formatDate} from "../lib/utils";
import { toast } from 'react-hot-toast';
import api from '../lib/axios';

/*
import image1 from '/images/downloaded_image_1.jpg';
import image2 from '/images/downloaded_image_2.jpg';
import image3 from '/images/downloaded_image_3.jpg';
import image4 from '/images/downloaded_image_4.jpg';
import image5 from '/images/downloaded_image_5.jpg';
import image6 from '/images/downloaded_image_6.jpg';
import image7 from '/images/downloaded_image_7.jpg';
import image8 from '/images/downloaded_image_8.jpg';
import image9 from '/images/downloaded_image_9.jpg';
import image10 from '/images/downloaded_image_10.jpg';
import image11 from '/images/downloaded_image_11.jpg';
import image12 from '/images/downloaded_image_12.jpg';
import image13 from '/images/downloaded_image_13.jpg';
import image14 from '/images/downloaded_image_14.jpg';
import image15 from '/images/downloaded_image_15.jpg';
import image16 from '/images/downloaded_image_16.jpg';
import image17 from '/images/downloaded_image_17.jpg';
import image18 from '/images/downloaded_image_18.jpg';

const images = {
    image1: image1,
    image2: image2,
    image3: image3,
    image4: image4,
    image5: image5,
    image6: image6,
    image7: image7,
    image8: image8,
    image9: image9,
    image10: image10,
    image11: image11,
    image12: image12,
    image13: image13,
    image14: image14,
    image15: image15,
    image16: image16,
    image17: image17,
    image18: image18    
}; 
*/

/* function ImageComponent({ imageName }) {
    return (
        <img src={images[imageName]} alt={`Dynamic image: ${imageName}`} />
    );
}

function ImageComponent2({ imageName }) {
  // Assuming images are in the public/images folder
  const imagePath = `/images/${imageName}.jpg`;

  return (
    <img src={imagePath} alt={`Dynamic image: ${imageName}`} />
  );
} */

const ImageComponent3 = (imageName) => {  
    const imagePath = `/images/downloaded_image_${imageName}.jpg`;
  return (    
    <img src={imagePath} alt={`Dynamic image: ${imageName}`} />
  );
}

const NoteCard = ({ note, notes, setNotes }) => {
    const handleDelete = async (e, id) => {
        e.preventDefault(); // get rid of navigation behavior
        
        if(!window.confirm("Are you sure you want to delete this note?")) return;

        try {
            await api.delete(`/notes/${id}`);
            toast.success("Note deleted successfully");           
            setNotes((prev) => prev.filter(note => note._id !== id)); // get rid of the deleted one
        } catch (error) {
            console.log("Error deleting note:", error);
            toast.error("Failed to delete note");
        }
    }
    
    return (        
        <Link to={`/note/${note._id}`}                
            className="card bg-base-100 hover:shadow-lg transition-all duration-200
                border-t-4 border-solid border-[#6f00ff]">
            <div className="card-body">                
                {note.imageName && ImageComponent3(note.imageName)  }
                <h3 className="card-title text-base-content">{note.title}</h3>
                <p className="text-base-content/70 line-clamp-3">{note.content}</p>
                <div className="card-actions justify-between items-center mt-4">
                    <span className="text-sm text-base-content/60">
                        { formatDate(new Date(note.createdAt)) }
                    </span>
                    <div className="flex items-center gap-1">
                        <button className="btn btn-outline btn-xs">
                            <PenSquareIcon className="size-4" />
                        </button>
                        <button className="btn btn-ghost btn-xs text-error" onClick={(e) => handleDelete(e, note._id)}>
                            <Trash2Icon className="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    )
};

export default NoteCard