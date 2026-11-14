import React from 'react'

const NoteImage = (imageName) => {
    const imagePath = `/images/downloaded_image_${imageName}.jpg`;    
    return (
        <img src={imagePath} alt={`Dynamic image: ${imageName}`} />
    );    
}

export default NoteImage