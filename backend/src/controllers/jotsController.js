import Image from '../models/Image.js';
import Jot from '../models/Jot.js'

export async function getAllJots (req, res) {
    try {
        const jots = await Jot.find().sort({ createAt: -1}); //newest first
        res.status(200).json(jots);   
    } catch (error) {
        console.error("Error in getAllJots controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}

export async function getJotById (req, res) {
    try {
        const jot = await Jot.findById(req.params.id)
        //res.status(200).json(jot)
        if (!jot) return res.status(404).json({message: "Jot not found"}); 
        res.json(jot);
    } catch (error) {
        console.error("Error in getJotById controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export async function createJot (req, res) {
    try {
        const {title, content, imageName} = req.body

        if (!title.trim() || !content.trim()) {
            return res.status(400).json({message: "Title and content are required"});
        }
        const newJot = new Jot({title, content, imageName})
        /* 
            console.log("req image: ", req.body.imageName)
            console.log("res image: ", res.imageName)
        */
        
        await newJot.save()
        res.status(201).json({message:"Jot created successfully"})
    } catch (error){
        console.error("Error in createJot controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export async function updateJot (req, res) {
    try {
        const {title,content, imageName} = req.body
        const updatedJot = await Jot.findByIdAndUpdate(
            req.params.id, 
            {title, content, imageName},
            {
                new: true
            })
        await updatedJot.save()
        if (!updatedJot) return res.status(404).json({message: "Jot not found"});

        res.status(200).json({message:"Jot updated successfully"})
    } catch (error) {
        console.error("Error in updateJot controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export async function deleteJot (req, res) {
    try {
        const deletedJot = await Jot.findByIdAndDelete(req.params.id)
        if (!deletedJot) return res.status(404).json({message: "Jot not found"});
        res.status(200).json({message:"Jot deleted successfully"})
    } catch (error) {
        console.error("Error in deleteJot controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}




export async function getAllImages (req, res) {
    try {
        const images = await Image.find().sort({ createAt: -1}); //newest first        
        res.status(200).json(images);
    } catch (error) {
        console.error("Error in getAllImages controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}

export async function getImageById (req, res) {
    try {
        const image = await Image.findById(req.params.id)
        // res.status(200).json(image);
        if (!image) return res.status(404).json({message: "Image not found"}); 
        res.json(image);
    } catch (error) {
        console.error("Error in getImageById controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}

export async function createImage (req, res) {
    try {
        // console.log(req.body)
        const { imageURL } = req.body
        // console.log(imageURL)
        if (!imageURL.trim()) {
            return res.status(400).json({message: "imageURL is required"});
        }
        const newImage = new Image({imageURL})
        
        await newImage.save()
        res.status(201).json({message:"Image created successfully"})
    } catch (error){
        console.error("Error in createImage controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}