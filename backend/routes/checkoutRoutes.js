import express from "express";
import {
  createCheckout,
  getAllCheckouts,
  deleteCheckout
} from "../controllers/checkoutController.js";

const router = express.Router();

router.post("/", createCheckout);       // Place order
router.get("/", getAllCheckouts);       // Get all orders
router.delete("/:id", deleteCheckout);  // Delete one

export default router;
