import express from "express"
import { getAllJots, getJotById, createJot, updateJot, deleteJot,
        getAllImages, getImageById, createImage,  } from "../controllers/jotsController.js";

// http://localhost:5001/api/Jots
const router = express.Router();

router.get("/", getAllJots)
router.post("/insert", createJot)
router.get("/exact:id", getJotById)

router.put("/replace:id", updateJot)
router.delete("remove/:id", deleteJot)

router.get("/images/", getAllImages)
router.post("/images/insert", createImage)
router.get("/images/exact:id", getImageById)

export default router;