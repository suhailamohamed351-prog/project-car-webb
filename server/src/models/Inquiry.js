import mongoose from "mongoose";
const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: "" },
  message: { type: String, required: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle" },
  status: { type: String, enum: ["New", "Contacted", "Closed"], default: "New" }
}, { timestamps: true });
export default mongoose.model("Inquiry", inquirySchema);
