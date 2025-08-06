import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      required: true,
    },
    detailDescription: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    size: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Solar Module", "Inverter", "Battery", "Radiant"],
      required: true,
    },
    image1: String,
    image2: String,
    image3: String,
    image4: String,
  },
  { timestamps: true }
);

const Module = mongoose.model("Module", moduleSchema);
export default Module;
