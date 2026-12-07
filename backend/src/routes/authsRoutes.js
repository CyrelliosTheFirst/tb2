import express from "express"
import { getAllAuths, getAuthById, isLoggedIn, createAuth, updateAuth, deleteAuth, deleteAllAuths } from "../controllers/authsController.js";

// http://localhost:5001/api/auths
const router = express.Router();

router.get("/",         getAllAuths)
router.get("/:id",      getAuthById)
router.get("/:email",   isLoggedIn)
router.post("/",        createAuth)
// router.put("/:id",      updateAuth)
// router.delete("/:id",   deleteAuth)
// router.delete("/",      deleteAllAuths) // Add this line to handle the DELETE request for all auths

export default router;