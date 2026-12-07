import mongoose from "mongoose";

// 1 Create Schema
// 2 Create Model based on that schema
const authSchema = new mongoose.Schema({   
    // authName: {
    //     type: String,
    //     required: true
    // },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    loggedIn: {
        type: Boolean,
        required: true
    }
},
{ timestamps: true} // createdAt, updatedAt - auto for mongodb)
);

const Auth = mongoose.model("Auth", authSchema);

export default Auth