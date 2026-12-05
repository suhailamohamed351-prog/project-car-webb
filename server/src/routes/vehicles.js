import { Router } from "express";
import Vehicle from "../models/Vehicle.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
router.get("/", async (req, res) => {
  const { search, make, fuel, transmission, minPrice, maxPrice, featured } = req.query;
  const filter = {};
  if (make) filter.make = new RegExp(`^${make}$`, "i");
  if (fuel) filter.fuel = fuel;
  if (transmission) filter.transmission = transmission;
  if (featured === "true") filter.featured = true;
  if (minPrice || maxPrice) filter.price = { ...(minPrice ? { $gte: Number(minPrice) } : {}), ...(maxPrice ? { $lte: Number(maxPrice) } : {}) };
  if (search) filter.$or = ["name", "make", "model"].map(k => ({ [k]: new RegExp(String(search), "i") }));
  const vehicles = await Vehicle.find(filter).sort({ createdAt: -1 });
  res.json({ vehicles });
});
router.get("/:id", async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);
  if (!vehicle) return res.status(404).json({ message: "Vehicle not found." });
  res.json({ vehicle });
});
router.post("/", protect, adminOnly, async (req, res) => {
  try { const vehicle = await Vehicle.create(req.body); res.status(201).json({ vehicle }); }
  catch (e) { res.status(400).json({ message: e.message || "Invalid vehicle details." }); }
});
router.put("/:id", protect, adminOnly, async (req, res) => {
  const vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!vehicle) return res.status(404).json({ message: "Vehicle not found." });
  res.json({ vehicle });
});
router.delete("/:id", protect, adminOnly, async (req, res) => {
  const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
  if (!vehicle) return res.status(404).json({ message: "Vehicle not found." });
  res.json({ message: "Vehicle deleted." });
});
export default router;
