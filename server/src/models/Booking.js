import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, default: "", trim: true, maxlength: 40 },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
  appointmentType: { type: String, enum: ["Viewing", "Test drive"], required: true },
  appointmentAt: { type: Date, required: true },
  notes: { type: String, default: "", trim: true, maxlength: 1000 },
  status: { type: String, enum: ["New", "Confirmed", "Completed", "Cancelled"], default: "New" }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
