import express from "express"
import { getAllJots, getJotById, createJot, updateJot, deleteJot } from "../controllers/jotsController.js";

// http://localhost:5001/api/Jots
const router = express.Router();

router.get("/",         getAllJots)
router.get("/:id",      getJotById)
router.post("/",        createJot)
router.put("/:id",      updateJot)
router.delete("/:id",   deleteJot)

export default router;