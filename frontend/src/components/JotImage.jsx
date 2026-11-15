import React from 'react'

const JotImage = (imageName) => {
    const imagePath = `/images/downloaded_image_${imageName}.jpg`;    
    return (
        <img src={imagePath} alt={`Dynamic image: ${imageName}`} />
    );    
}

export default JotImage