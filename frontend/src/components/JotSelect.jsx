import React from 'react'

const JotSelect = ({ images, selectedImage, setSelectedImage, setImageName }) => {
  return (
    <select
      className="text-right text-lg select-bordered border-2 rounded-lg"
      value={selectedImage}
      onChange={(e) => setSelectedImage(e.target.value)}
    >
        <option value="" disabled>Select an image</option>
        {images.map((image, index) => (
            <option key={image._id} value={image.imageURL}>                
                {index + 1}.  {image.createdAt}
            </option>
        ))}
    </select>
  )
}

export default JotSelect