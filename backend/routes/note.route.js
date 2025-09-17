import express from "express"
import { createdNote, deleteNote, getNotes, updateNote } from "../controllers/note.controller.js"

const router = express.Router()

router.post("/create-note", createdNote)
router.get("/get-notes", getNotes)
router.put("/update-note/:id", updateNote) 
router.delete("/delete-note/:id", deleteNote)
export default router