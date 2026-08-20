import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

import { connectDB } from "./config/db.js";
import { ensureSeedAdmin } from "./seed.js";

import authRoutes from "./routes/auth.js";
import plansRoutes from "./routes/plans.js";
import testimonialsRoutes from "./routes/testimonials.js";
import statsRoutes from "./routes/stats.js";
import industriesRoutes from "./routes/industries.js";
import coverageRoutes from "./routes/coverage.js";
import contactRoutes from "./routes/contact.js";
import settingsRoutes from "./routes/settings.js";
import dashboardRoutes from "./routes/dashboard.js";
import uploadRoutes from "./routes/upload.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json({ limit: "2mb" }));

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// Serve uploaded images (logos, gallery photos, avatars)
app.use("/uploads", express.static(path.join(__dirname, "./uploads")));

app.get("/api/health", (req, res) => res.json({ status: "ok", time: new Date().toISOString() }));

app.use("/api/auth", authRoutes);
app.use("/api/plans", plansRoutes);
app.use("/api/testimonials", testimonialsRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/industries", industriesRoutes);
app.use("/api/coverage", coverageRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/upload", uploadRoutes);

// --- Serve the built React app (single-app deployment, e.g. Hostinger) ---
const clientDist = path.join(__dirname, "../client/dist");
app.use(express.static(clientDist));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api") || req.path.startsWith("/uploads")) return next();
  res.sendFile(path.join(clientDist, "index.html"));
});

app.use((req, res) => res.status(404).json({ message: "Not found." }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error." });
});

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();
  await ensureSeedAdmin();
  app.listen(PORT, () => console.log(`[server] RPNSPL API running on port ${PORT}`));
})();
