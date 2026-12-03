import React from 'react'

const ImageDisplay = (imageSource) => {
  
  return (
    !imageSource ? <div></div> : <img src={imageSource} alt="pixabay"/>      
  )
}

export default ImageDisplay