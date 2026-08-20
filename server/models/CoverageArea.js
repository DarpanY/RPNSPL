import mongoose from "mongoose";

const coverageAreaSchema = new mongoose.Schema(
  {
    city: { type: String, required: true },
    state: { type: String, default: "Madhya Pradesh" },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    coveragePercent: { type: Number, default: 0 },
    status: { type: String, enum: ["live", "expanding", "planned"], default: "live" },
    isHub: { type: Boolean, default: false }, // e.g. Indore HQ
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("CoverageArea", coverageAreaSchema);
