import Note from '../models/Note.js'

export async function getAllNotes (req, res) {
    try {
        const notes = await Note.find().sort({ createAt: -1}); //newest first
        res.status(200).json(notes);   
    } catch (error) {
        console.error("Error in getAllNotes controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}

export async function getNoteById (req, res) {
    try {
        const note = await Note.findById(req.params.id)
        //res.status(200).json(note)
        if (!note) return res.status(404).json({message: "Jot not found"}); 
        res.json(note);
    } catch (error) {
        console.error("Error in getNoteById controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export async function createNote (req, res) {
    try {
        const {title, content, imageName} = req.body       
        /*  
            const noteCount = await Note.find();
            console.log("noteCount: " + noteCount)
            noteCount++;
            console.log("noteCount: " + noteCount)
        */
        if (!title.trim() || !content.trim()) {
            return res.status(400).json({message: "Title and content are required"});
        }
        const newNote = new Note({title, content, imageName})
        /* 
            console.log("req image: ", req.body.imageName)
            console.log("res image: ", res.imageName)
        */
        
        await newNote.save()
        res.status(201).json({message:"Jot created successfully"})
    } catch (error){
        console.error("Error in createNote controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export async function updateNote (req, res) {
    try {
        const {title,content, imageName} = req.body
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id, 
            {title, content, imageName},
            {
                new: true
            })
        await updatedNote.save()
        if (!updatedNote) return res.status(404).json({message: "Jot not found"});

        res.status(200).json({message:"Jot updated successfully"})
    } catch (error) {
        console.error("Error in updateNote controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export async function deleteNote (req, res) {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id)
        if (!deletedNote) return res.status(404).json({message: "Jot not found"});
        res.status(200).json({message:"Jot deleted successfully"})
    } catch (error) {
        console.error("Error in deleteNote controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}