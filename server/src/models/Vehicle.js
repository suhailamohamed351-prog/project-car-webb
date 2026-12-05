import mongoose from "mongoose";
const vehicleSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  make: { type: String, required: true, trim: true },
  model: { type: String, required: true, trim: true },
  year: { type: Number, required: true },
  price: { type: Number, required: true },
  mileage: { type: Number, default: 0 },
  fuel: { type: String, default: "Petrol" },
  transmission: { type: String, default: "Automatic" },
  engine: { type: String, default: "" },
  description: { type: String, default: "" },
  image: { type: String, default: "" },
  images: [{ type: String }],
  status: { type: String, enum: ["Available", "Reserved", "Sold"], default: "Available" },
  featured: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model("Vehicle", vehicleSchema);
