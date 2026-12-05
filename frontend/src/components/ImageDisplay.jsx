import React from 'react'

const ImageDisplay = ( { imageSource } ) => {
  // console.log("imageSource", imageSource)
  return (
    !imageSource ? <p>No image available</p> : <img src={imageSource} alt="pixabay"/>      
  )
}

export default ImageDisplay