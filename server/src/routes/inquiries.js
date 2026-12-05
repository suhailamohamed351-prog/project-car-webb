import { Router } from "express";
import { body, validationResult } from "express-validator";
import Inquiry from "../models/Inquiry.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
router.post("/", body("name").trim().notEmpty(), body("email").isEmail(), body("message").trim().notEmpty(), async (req, res) => {
  if (!validationResult(req).isEmpty()) return res.status(400).json({ message: "Please complete your name, valid email and message." });
  const inquiry = await Inquiry.create(req.body);
  res.status(201).json({ message: "Your enquiry has been sent. Our team will contact you.", inquiry });
});
router.get("/", protect, adminOnly, async (_req, res) => {
  const inquiries = await Inquiry.find().populate("vehicle", "name make model").sort({ createdAt: -1 });
  res.json({ inquiries });
});
router.patch("/:id", protect, adminOnly, async (req, res) => {
  const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  if (!inquiry) return res.status(404).json({ message: "Inquiry not found." });
  res.json({ inquiry });
});
export default router;
