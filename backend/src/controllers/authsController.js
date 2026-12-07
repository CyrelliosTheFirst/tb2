import Auth from '../models/Auth.js';

export async function getAllAuths (req, res) {
    var count = 0
    try {
        const auths = await Auth.find().sort({ createAt: -1}); //newest first
        console.log("initial auths:", auths.length)              
        res.status(200).json(auths);
    } catch (error) {
        console.error("Error in getAllAuths controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}
// export async function getAllAuths (req, res) {
//     try {
//         const auths = await Auth.find().sort({ createAt: -1}); //newest first
//         console.log("initial auths:", auths.length)
//         const all = await Promise.all(auths.map(async (auth) => {
//             return await Auth.findById(auth._id)
//         }))
        
//         console.log("all auths:", all.length)
//         res.status(200).json(all);
//     } catch (error) {
//         console.error("Error in getAllAuths controller", error)
//         res.status(500).json({ message: "Internal server error" })
//     }    
// }

export async function getAuthById (req, res) {
    try {
        const auth = await Auth.findById(req.params.id)
        if (!auth) return res.status(404).json({message: "Auth not found"}); 
        res.json(auth);
    } catch (error) {
        console.error("Error in getAuthById controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}

export async function createAuth (req, res) {
    try {
        const { authUrl } = req.body
        if (!authUrl.trim()) {
            return res.status(400).json({message: "authUrl is required"});
        }
        const newAuth = new Auth({authUrl})
        
        await newAuth.save()
        res.status(201).json({message:"Auth created successfully"})
    } catch (error){
        console.error("Error in createAuth controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export async function updateAuth (req, res) {
    try {
        const { authUrl}  = req.body
        const updatedAuth = await Auth.findByIdAndUpdate(
            req.params.id, 
            { authUrl },
            {
                new: true
            })
        await updatedAuth.save()
        if (!updatedAuth) return res.status(404).json({message: "Auth not found"});

        res.status(200).json({message:"Auth updated successfully"})
    } catch (error) {
        console.error("Error in updateAuth controller", error)
        res.status(500).json({ message: "Internal server error" })        
    }
}

export async function deleteAuth (req, res) {
    try {
        const deletedAuth = await Auth.findByIdAndDelete(req.params.id)
        if (!deletedAuth) return res.status(404).json({message: "Auth not found"});
        res.status(200).json({message:"Auth deleted successfully"})        

    } catch (error) {
        console.error("Error in deleteAuth controller", error)
        res.status(500).json({ message: "Internal server error" })        
    }
}

export async function deleteAllAuths (req, res) {
    try {
        await Auth.deleteMany({})
        res.status(200).json({message:"All auths deleted successfully"})        
    } catch (error) {
        console.error("Error in deleteAllAuths controller", error)
        res.status(500).json({ message: "Internal server error" })        
    }
} 

// New Auth related functions

export async function LogIn (req, res) {
    try {
        const auth = await Auth.findOne({ email: req.email})
        if (!auth) return res.status(404).json({message: "Auth not found"}); 
        res.json(auth);
    } catch (error) {
        console.error("Error in getAuthById controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}

export async function isLoggedIn (req, res) {
    try {
        const auth = await Auth.findById(req.params.id)
        if (!auth) return res.status(404).json({message: "Auth not found"}); 
        res.json(auth);
    } catch (error) {
        console.error("Error in getAuthById controller", error)
        res.status(500).json({ message: "Internal server error" })
    }    
}


