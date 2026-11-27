import React from 'react'

function JotDropdownURL({key, image, index}) {
  return (        
    <option 
        className=""
        key={image._id} 
        value={image.imageURL}>
        {index + 1}       
    </option>
  )
}

export default JotDropdownURL