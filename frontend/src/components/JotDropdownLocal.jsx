import React from 'react'

const fileCount = Object.keys(import.meta.glob("/images/*")).length - 2;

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

function JotDropdown({ imageName, setImageName }) {
  return (    
    <select
        className="text-center text-lg select-bordered border-2 rounded-lg"
        value={imageName}
        onChange={(e) => setImageName(e.target.value)}
    >
        {imageList.map((img, index) => (
        <option 
            className=""
            key={img.filename} 
            value={index}>
            {index}
        </option>                    
        ))}
    </select>
  )
}

export default JotDropdown