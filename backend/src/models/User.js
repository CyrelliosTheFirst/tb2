import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Stored as a bcrypt hash
});

export default mongoose.model("User", userSchema);
