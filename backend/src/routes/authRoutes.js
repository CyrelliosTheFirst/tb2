import express from "express"
import {me, login, logout, register} from "../controllers/authController.js";

// http://localhost:5001/api/Auth
const router = express.Router();

// router.get("/",         getAllImages)
// router.get("/:id",      getImageById)
router.get("/me",           me)
router.post("/login",       login)
router.post("/logout",      logout)
router.post("/register",    register)
// router.put("/:id",      updateImage)
// router.delete("/:id",   deleteImage)
// router.delete("/",      deleteAllImages) // Add this line to handle the DELETE request for all images

export default router;