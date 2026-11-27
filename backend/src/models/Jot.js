import mongoose from "mongoose";

// 1 Create Schema
// 2 Create Model based on that schema
const jotSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    imageName: {
        type: String,
        required: false
    },
    imageUrl: {
        type: String,
        required: false
    }
},
{ timestamps: true} // createdAt, updatedAt - auto for mongodb)
);


const Jot = mongoose.model("Jot", jotSchema);

export default Jot