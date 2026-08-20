import { Router } from "express";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import Admin from "../models/Admin.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: "Too many login attempts. Try again in 15 minutes." },
});

function signToken(admin) {
  return jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

router.post("/login", loginLimiter, async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
  if (!admin) {
    return res.status(401).json({ message: "Incorrect email or password." });
  }

  const valid = await admin.comparePassword(password);
  if (!valid) {
    return res.status(401).json({ message: "Incorrect email or password." });
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signToken(admin);
  res.json({ token, admin });
});

router.get("/me", requireAdmin, async (req, res) => {
  res.json({ admin: req.admin });
});

router.post("/change-password", requireAdmin, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: "Current and new password are required." });
  }
  if (newPassword.length < 8) {
    return res.status(400).json({ message: "New password must be at least 8 characters." });
  }

  const valid = await req.admin.comparePassword(currentPassword);
  if (!valid) {
    return res.status(401).json({ message: "Current password is incorrect." });
  }

  await req.admin.setPassword(newPassword);
  await req.admin.save();
  res.json({ message: "Password updated." });
});

export default router;
