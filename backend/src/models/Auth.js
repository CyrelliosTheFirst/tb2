import mongoose from "mongoose";

const authSchema = new mongoose.Schema({       
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
},
{ timestamps: true} // createdAt, updatedAt - auto for mongodb)
);

const Auth = mongoose.model("Auth", authSchema);

export default Auth