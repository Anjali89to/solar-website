import Checkout from "../models/checkoutModel.js";

// Create order
export const createCheckout = async (req, res) => {
  try {
    const { name, email, phone, pincode, state, address } = req.body;

    const newOrder = new Checkout({
      name,
      email,
      phone,
      pincode,
      state,
      address
    });

    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully", data: newOrder });
  } catch (error) {
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
};

// Get all orders
export const getAllCheckouts = async (req, res) => {
  try {
    const orders = await Checkout.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};

// Delete by ID
export const deleteCheckout = async (req, res) => {
  try {
    const { id } = req.params;
    await Checkout.findByIdAndDelete(id);
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete order", error: error.message });
  }
};
