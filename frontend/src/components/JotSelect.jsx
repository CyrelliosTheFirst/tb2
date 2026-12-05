import React from 'react'

const JotSelect = ({loadingImages, images, selectedImage, setSelectedImage}) => {  

  // console.log("images in JotSelect:", images)
  if (loadingImages) {
    return <span className="text-sm text-gray-500">Loading images...</span>;
  }
  return (
    <select
      className="text-right text-lg select-bordered border-2 rounded-lg"
      value={selectedImage}
      onChange={(e) => setSelectedImage(e.target.value)}
    >
        {images ? 
          images.map((image, index) => (
              <option key={image._id} value={image.imageUrl}>                
                  {index + 1} - {image.createdAt}
              </option>
          ))
          :
          <option value="" disabled>Select an image</option>
        }
    </select>
  )
}

export default JotSelect