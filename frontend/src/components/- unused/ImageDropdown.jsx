import react from 'react'

const setImageNameClean = (newName) => {
    console.log("imageName: " + imageName);
    console.log("newName: " + newName);
    
    const fixNameL = newName.split("(")[0];
    console.log("fixName (Left):  " + fixNameL);

    const fixNameR = fixNameL[1].split(")");
    console.log("fixName (Right): " + fixNameR);

    const fixName = fixNameR[0];    
    console.log("fixName : " + fixName);

    setImageName(fixName);        
    console.log("imageName (End): " + (imageName))

    return fixName;
  }
  
  function ImageDropdown(imageName) {    
    return (
      <div>
        <select
          value={imageName}
          onChange={(e) => setImageNameClean(e.target.value)}
        >
          <option value="" disabled>Select an image</option>

          {imageList.map((img, index) => (
            <option key={img.filename} value={img.url}>
              {index}
            </option>
            
          ))}
        </select>

        {/* Optional: Preview the selected image */}
        {selectedUrl && (
          <div style={{ marginTop: '1rem' }}>
            <img src={imageName} alt="Selected preview" width={200} />
          </div>
        )}
      </div>
    );
  } export default ImageDropdown