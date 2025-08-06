import mongoose from "mongoose";

const checkoutSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    pincode: String,
    state: String,
    address: String,
    paymentMode: {
      type: String,
      default: "Cash on Delivery"
    },
  },
  { timestamps: true }
);

export default mongoose.model("Checkout", checkoutSchema);
