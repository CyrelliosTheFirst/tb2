import React from 'react'

const JotImage = (imageName) => {
    let imagePath = `/images/downloaded_image.jpg`;
    if (parseInt(imageName, 10) !== 0) {
        imagePath = `/images/downloaded_image (${imageName}).jpg`;
    }
    // console.log(`imagePath: ${imagePath}`)
    return (
        <img src={imagePath} alt={`Dynamic image: ${imagePath}`} />
    );    
}

export default JotImage