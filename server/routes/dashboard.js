import { Router } from "express";
import { requireAdmin } from "../middleware/auth.js";
import Plan from "../models/Plan.js";
import Testimonial from "../models/Testimonial.js";
import Industry from "../models/Industry.js";
import CoverageArea from "../models/CoverageArea.js";
import ContactMessage from "../models/ContactMessage.js";
import Admin from "../models/Admin.js";

const router = Router();

router.get("/summary", requireAdmin, async (req, res) => {
  const [plans, testimonials, industries, coverageAreas, newMessages, totalMessages, admins] =
    await Promise.all([
      Plan.countDocuments(),
      Testimonial.countDocuments(),
      Industry.countDocuments(),
      CoverageArea.countDocuments(),
      ContactMessage.countDocuments({ status: "new" }),
      ContactMessage.countDocuments(),
      Admin.countDocuments(),
    ]);

  const recentMessages = await ContactMessage.find().sort({ createdAt: -1 }).limit(5);

  res.json({
    counts: { plans, testimonials, industries, coverageAreas, newMessages, totalMessages, admins },
    recentMessages,
  });
});

export default router;
