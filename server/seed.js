import "dotenv/config";
import Admin from "./models/Admin.js";
import Plan from "./models/Plan.js";
import Testimonial from "./models/Testimonial.js";
import Stat from "./models/Stat.js";
import Industry from "./models/Industry.js";
import CoverageArea from "./models/CoverageArea.js";
import SiteSetting from "./models/SiteSetting.js";
import { connectDB } from "./config/db.js";
import mongoose from "mongoose";

// Runs automatically every time the server boots.
// Creates the first admin account from .env if no admin exists yet — safe to leave in.
export async function ensureSeedAdmin() {
  const existing = await Admin.countDocuments();
  if (existing > 0) return;

  const email = process.env.ADMIN_SEED_EMAIL;
  const password = process.env.ADMIN_SEED_PASSWORD;
  if (!email || !password) {
    console.warn("[seed] No admin exists and ADMIN_SEED_EMAIL/PASSWORD not set — skipping.");
    return;
  }

  const admin = new Admin({ name: "RPNSPL Admin", email, role: "superadmin" });
  await admin.setPassword(password);
  await admin.save();
  console.log(`[seed] Created first admin account: ${email}`);
}

// Full demo content seed — run manually with: npm run seed
async function seedContent() {
  await connectDB();

  await ensureSeedAdmin();

  await Stat.deleteMany({});
  await Stat.insertMany([
    { label: "Years of Excellence", value: "15", suffix: "+", section: "hero", order: 1 },
    { label: "City Coverage", value: "85", suffix: "%", section: "hero", order: 2 },
    { label: "Network Uptime", value: "99.99", suffix: "%", section: "hero", order: 3 },
    { label: "Wireless Redundancy", value: "100", suffix: "%", section: "hero", order: 4 },
    { label: "Years in Business", value: "15", suffix: "+", section: "enterprise", order: 1 },
    { label: "Enterprise Clients", value: "5000", suffix: "+", section: "enterprise", order: 2 },
    { label: "Core Bandwidth", value: "STM4", suffix: "+", section: "enterprise", order: 3 },
    { label: "Fiber Coverage", value: "85", suffix: "%", section: "enterprise", order: 4 },
    { label: "Network Operations", value: "24", suffix: "×7", section: "enterprise", order: 5 },
    { label: "Guaranteed Uptime", value: "99.99", suffix: "%", section: "enterprise", order: 6 },
  ]);

  await Plan.deleteMany({});
  await Plan.insertMany([
    {
      name: "Business Fiber 100",
      tagline: "For growing teams",
      speed: "100 Mbps",
      price: 4999,
      category: "business",
      features: ["Symmetric upload/download", "99.9% SLA", "Business-hours support", "Static IP included"],
      order: 1,
    },
    {
      name: "Business Fiber 300",
      tagline: "Our most popular tier",
      speed: "300 Mbps",
      price: 9999,
      category: "business",
      features: ["Symmetric upload/download", "99.95% SLA", "24×7 priority support", "2 Static IPs", "Free installation"],
      featured: true,
      order: 2,
    },
    {
      name: "Enterprise Leased Line",
      tagline: "Dedicated, uncontended bandwidth",
      speed: "1 Gbps",
      price: 24999,
      category: "leased-line",
      features: ["Dedicated fiber leased line", "99.99% uptime SLA", "24×7 NOC monitoring", "Redundant wireless backup", "Dedicated account manager"],
      order: 3,
    },
    {
      name: "Corporate WiFi Managed",
      tagline: "For offices and campuses",
      speed: "500 Mbps",
      price: 14999,
      category: "enterprise",
      features: ["Managed enterprise WiFi", "Guest network isolation", "Real-time usage analytics", "On-site support"],
      order: 4,
    },
  ]);

  await Testimonial.deleteMany({});
  await Testimonial.insertMany([
    {
      clientName: "Rohit Malhotra",
      designation: "IT Director",
      company: "Vertex Manufacturing",
      quote:
        "RPNSPL rebuilt how our plant floor stays connected. Uptime has been flawless for two years running.",
      rating: 5,
      order: 1,
    },
    {
      clientName: "Ananya Deshmukh",
      designation: "Operations Head",
      company: "Meridian Hospitals",
      quote:
        "Zero downtime during our ICU expansion. Their NOC caught a fiber cut before we even noticed a blip.",
      rating: 5,
      order: 2,
    },
    {
      clientName: "Karan Sethi",
      designation: "CTO",
      company: "Northbridge Financial",
      quote: "The dedicated leased line gives us the latency guarantees our trading desk needs.",
      rating: 5,
      order: 3,
    },
  ]);

  await Industry.deleteMany({});
  await Industry.insertMany([
    { name: "Government", description: "Secure, compliant connectivity for public institutions.", order: 1 },
    { name: "Information Technology", description: "Low-latency backbone for dev, staging and production.", order: 2 },
    { name: "Hospitals", description: "Redundant uptime for critical care systems.", order: 3 },
    { name: "Education", description: "Campus-wide fiber for classrooms and research.", order: 4 },
    { name: "Real Estate", description: "Fiber-ready infrastructure for new developments.", order: 5 },
    { name: "Manufacturing", description: "Reliable connectivity across plant floors.", order: 6 },
    { name: "Banking & Finance", description: "Encrypted, monitored links for financial data.", order: 7 },
    { name: "Corporate", description: "Scalable bandwidth for growing headcounts.", order: 8 },
  ]);

  await CoverageArea.deleteMany({});
  await CoverageArea.insertMany([
    { city: "Indore", lat: 22.7196, lng: 75.8577, coveragePercent: 85, status: "live", isHub: true, order: 1 },
    { city: "Bhopal", lat: 23.2599, lng: 77.4126, coveragePercent: 40, status: "expanding", order: 2 },
    { city: "Ujjain", lat: 23.1793, lng: 75.7849, coveragePercent: 30, status: "expanding", order: 3 },
    { city: "Dewas", lat: 22.9676, lng: 76.0534, coveragePercent: 25, status: "live", order: 4 },
    { city: "Pithampur", lat: 22.6067, lng: 75.6869, coveragePercent: 60, status: "live", order: 5 },
    { city: "Ratlam", lat: 23.3315, lng: 75.0367, coveragePercent: 10, status: "planned", order: 6 },
  ]);

  const existingSettings = await SiteSetting.findOne({ key: "main" });
  if (!existingSettings) {
    await SiteSetting.create({
      key: "main",
      trustedLogos: [
        { name: "Vertex Manufacturing", logoUrl: "" },
        { name: "Meridian Hospitals", logoUrl: "" },
        { name: "Northbridge Financial", logoUrl: "" },
        { name: "Indore Municipal Corp", logoUrl: "" },
      ],
      footer: {
        newsletterHeading: "Stay ahead of the network.",
        quickLinks: [
          { label: "Plans", url: "#plans" },
          { label: "Coverage", url: "#coverage" },
          { label: "Support", url: "#contact" },
        ],
        socialLinks: [
          { platform: "LinkedIn", url: "https://linkedin.com" },
          { platform: "Twitter", url: "https://twitter.com" },
        ],
        certifications: [],
      },
    });
  }

  console.log("[seed] Demo content seeded successfully.");
  await mongoose.disconnect();
}

// Allow `npm run seed` to execute this file directly
if (process.argv[1] && process.argv[1].endsWith("seed.js")) {
  seedContent()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("[seed] failed:", err);
      process.exit(1);
    });
}
