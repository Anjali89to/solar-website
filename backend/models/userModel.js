import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullname: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  state: String,
  city: String,
  pincode: String,
  address: String,
}, { timestamps: true });

export default mongoose.model("User", userSchema);
