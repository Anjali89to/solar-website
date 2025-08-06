import Vendor from "../models/Vendor.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Register vendor
export const registerVendor = async (req, res) => {
  const { name, email, phone, password, address, state, city, gstNo, companyName } = req.body;

  try {
    const existing = await Vendor.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const vendor = await Vendor.create({
      name,
      email,
      phone,
      password: hashedPassword,
      address,
      state,
      city,
      gstNo,
      companyName
    });

    res.status(201).json({ message: "Vendor registered successfully", vendor });
  } catch (err) {
    res.status(500).json({ message: "Error registering vendor", error: err.message });
  }
};

// Login vendor
export const loginVendor = async (req, res) => {
  const { email, password } = req.body;

  try {
    const vendor = await Vendor.findOne({ email });
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    const isMatch = await bcrypt.compare(password, vendor.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ id: vendor._id }, "secret123", { expiresIn: "1d" });

    res.status(200).json({ message: "Login successful", token, vendor });
  } catch (err) {
    res.status(500).json({ message: "Login error", error: err.message });
  }
};

// Get all vendors (admin)
export const getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({ createdAt: -1 });
    res.status(200).json(vendors);
  } catch (err) {
    res.status(500).json({ message: "Error fetching vendors", error: err.message });
  }
};

// Delete vendor (admin)
export const deleteVendor = async (req, res) => {
  try {
    await Vendor.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Vendor deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting vendor", error: err.message });
  }
};
