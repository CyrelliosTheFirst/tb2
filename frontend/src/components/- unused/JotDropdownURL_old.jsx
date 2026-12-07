import React from 'react'

function JotDropdownURL({urlList, selectedImage, setSelectedImage}) {
  return (
    <select
      className="text-right text-lg select-bordered border-2 rounded-lg"
      value={selectedImage}
      onChange={(e) => setSelectedImage(e.target.value)}
    >
      <option value="" disabled>Select an option</option>                              
      {urlList.map((image, index) => (               
        <option key={image.imageURL} value={image.imageURL}>
            {index + 1}.  {image.createdAt}            
        </option>
      ))}   
    </select>     
  )
}

export default JotDropdownURL