import express from "express";
import {
  registerVendor,
  loginVendor,
  getAllVendors,
  deleteVendor
} from "../controllers/vendorController.js";

const router = express.Router();

router.post("/register", registerVendor);
router.post("/login", loginVendor);
router.get("/all", getAllVendors);         // Admin use
router.delete("/delete/:id", deleteVendor); // Admin use

export default router;
