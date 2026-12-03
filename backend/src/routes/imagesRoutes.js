import express from "express"
import { getAllImages, getImageById, createImage, updateImage, deleteImage, deleteAllImages } from "../controllers/imagesController.js";

// http://localhost:5001/api/Jots
const router = express.Router();

router.get("/",         getAllImages)
router.get("/:id",      getImageById)
router.post("/",        createImage)
router.put("/:id",      updateImage)
router.delete("/:id",   deleteImage)
router.delete("/",      deleteAllImages) // Add this line to handle the DELETE request for all images

export default router;