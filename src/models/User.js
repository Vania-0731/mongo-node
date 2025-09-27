import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  lastName: String,
  age: { type: Number, min: 18, required: true },
  phoneNumber: { type: String },
  email: { type: String, unique: true },
  password: { type: String, minlength: 8, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("User", userSchema);
