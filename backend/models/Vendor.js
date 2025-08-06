import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  address: String,
  state: String,
  city: String,
  gstNo: String,
  companyName: String,
}, { timestamps: true });

export default mongoose.model("Vendor", vendorSchema);
