import Image from '../models/Image.js';

export async function getAllImages (req, res) {
    var count = 0
    try {
        const images = await Image.find().sort({ createAt: -1}); //newest first
        console.log("initial images:", images.length)              
        res.status(200).json(images);
    } catch (error) {
        console.error("Error in getAllImages controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}
// export async function getAllImages (req, res) {
//     try {
//         const images = await Image.find().sort({ createAt: -1}); //newest first
//         console.log("initial images:", images.length)
//         const all = await Promise.all(images.map(async (image) => {
//             return await Image.findById(image._id)
//         }))
        
//         console.log("all images:", all.length)
//         res.status(200).json(all);
//     } catch (error) {
//         console.error("Error in getAllImages controller", error)
//         res.status(500).json({ message: "Internal server error" })
//     }    
// }

export async function getImageById (req, res) {
    try {
        const image = await Image.findById(req.params.id)
        if (!image) return res.status(404).json({message: "Image not found"}); 
        res.json(image);
    } catch (error) {
        console.error("Error in getImageById controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}

export async function createImage (req, res) {
    try {
        const { imageUrl } = req.body
        if (!imageUrl.trim()) {
            return res.status(400).json({message: "imageUrl is required"});
        }
        const newImage = new Image({imageUrl})
        
        await newImage.save()
        res.status(201).json({message:"Image created successfully"})
    } catch (error){
        console.error("Error in createImage controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export async function updateImage (req, res) {
    try {
        const { imageUrl}  = req.body
        const updatedImage = await Image.findByIdAndUpdate(
            req.params.id, 
            { imageUrl },
            {
                new: true
            })
        await updatedImage.save()
        if (!updatedImage) return res.status(404).json({message: "Image not found"});

        res.status(200).json({message:"Image updated successfully"})
    } catch (error) {
        console.error("Error in updateImage controller", error)
        res.status(500).json({ message: "Internal server error" })        
    }
}

export async function deleteImage (req, res) {
    try {
        const deletedImage = await Image.findByIdAndDelete(req.params.id)
        if (!deletedImage) return res.status(404).json({message: "Image not found"});
        res.status(200).json({message:"Image deleted successfully"})        

    } catch (error) {
        console.error("Error in deleteImage controller", error)
        res.status(500).json({ message: "Internal server error" })        
    }
}

export async function deleteAllImages (req, res) {
    try {
        await Image.deleteMany({})
        res.status(200).json({message:"All images deleted successfully"})        
    } catch (error) {
        console.error("Error in deleteAllImages controller", error)
        res.status(500).json({ message: "Internal server error" })        
    }
} 