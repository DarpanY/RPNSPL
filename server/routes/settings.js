import { Router } from "express";
import SiteSetting from "../models/SiteSetting.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

async function getOrCreateSettings() {
  let settings = await SiteSetting.findOne({ key: "main" });
  if (!settings) {
    settings = await SiteSetting.create({ key: "main" });
  }
  return settings;
}

router.get("/", async (req, res) => {
  const settings = await getOrCreateSettings();
  res.json(settings);
});

router.put("/", requireAdmin, async (req, res) => {
  const settings = await getOrCreateSettings();
  Object.assign(settings, req.body);
  await settings.save();
  res.json(settings);
});

export default router;
