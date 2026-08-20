import { Router } from "express";
import rateLimit from "express-rate-limit";
import ContactMessage from "../models/ContactMessage.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

const submitLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 8,
  message: { message: "Too many submissions. Please try again shortly." },
});

// Public: submit contact / availability-check form
router.post("/", submitLimiter, async (req, res) => {
  try {
    const { name, phone, email, message } = req.body;
    if (!name || !phone || !email || !message) {
      return res.status(400).json({ message: "Name, phone, email and message are required." });
    }

    const doc = await ContactMessage.create({
      ...req.body,
      ipAddress: req.ip,
    });

    res.status(201).json({ message: "Thanks — our team will reach out shortly.", id: doc._id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: list all messages
router.get("/", requireAdmin, async (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const messages = await ContactMessage.find(filter).sort({ createdAt: -1 });
  res.json(messages);
});

// Admin: update status
router.put("/:id", requireAdmin, async (req, res) => {
  const doc = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  if (!doc) return res.status(404).json({ message: "Not found." });
  res.json(doc);
});

// Admin: delete
router.delete("/:id", requireAdmin, async (req, res) => {
  const doc = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ message: "Not found." });
  res.json({ message: "Deleted." });
});

export default router;
