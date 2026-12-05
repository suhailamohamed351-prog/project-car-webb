import { Router } from "express";
import { body, param, validationResult } from "express-validator";
import Booking from "../models/Booking.js";
import Vehicle from "../models/Vehicle.js";
import { protect, adminOnly } from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();
const bookingStatuses = ["New", "Confirmed", "Completed", "Cancelled"];

router.post(
  "/",
  body("name").trim().notEmpty().isLength({ max: 100 }),
  body("email").isEmail().normalizeEmail().isLength({ max: 254 }),
  body("phone").optional().trim().isLength({ max: 40 }),
  body("vehicle").isMongoId(),
  body("appointmentType").isIn(["Viewing", "Test drive"]),
  body("appointmentAt")
    .isISO8601()
    .toDate()
    .custom((value) => value instanceof Date && value.getTime() > Date.now()),
  body("notes").optional().trim().isLength({ max: 1000 }),
  asyncHandler(async (req, res) => {
    if (!validationResult(req).isEmpty()) {
      return res.status(400).json({ message: "Please provide valid contact details, an available vehicle and a future appointment time." });
    }

    const vehicle = await Vehicle.findOne({ _id: req.body.vehicle, status: "Available" });
    if (!vehicle) return res.status(409).json({ message: "This vehicle is no longer available. Please choose another vehicle." });

    const booking = await Booking.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone || "",
      vehicle: vehicle._id,
      appointmentType: req.body.appointmentType,
      appointmentAt: req.body.appointmentAt,
      notes: req.body.notes || ""
    });
    res.status(201).json({ message: "Your appointment request has been sent.", booking });
  })
);

router.get("/", protect, adminOnly, asyncHandler(async (_req, res) => {
  const bookings = await Booking.find()
    .populate("vehicle", "name make model year image")
    .sort({ appointmentAt: 1 });
  res.json({ bookings });
}));

router.patch(
  "/:id",
  protect,
  adminOnly,
  param("id").isMongoId(),
  body("status").isIn(bookingStatuses),
  asyncHandler(async (req, res) => {
    if (!validationResult(req).isEmpty()) {
      return res.status(400).json({ message: "Choose a valid appointment status." });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    ).populate("vehicle", "name make model year image");
    if (!booking) return res.status(404).json({ message: "Appointment request not found." });
    res.json({ booking });
  })
);

export default router;
