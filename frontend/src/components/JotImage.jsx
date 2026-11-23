import React from 'react'

const JotImage = (imageName) => {
    const imagePath = `/images/downloaded_image (${imageName}).jpg`;
    console.log(imagePath)
    return (
        <img src={imagePath} alt={`Dynamic image: ${imageName}`} />
    );    
}

export default JotImage