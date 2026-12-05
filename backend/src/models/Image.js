import mongoose from "mongoose";

// 1 Create Schema
// 2 Create Model based on that schema
const imageSchema = new mongoose.Schema({   
    // imageName: {
    //     type: String,
    //     required: true
    // },
    imageUrl: {
        type: String,
        required: true
    }
},
{ timestamps: true} // createdAt, updatedAt - auto for mongodb)
);

const Image = mongoose.model("Image", imageSchema);

export default Image