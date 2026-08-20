import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tagline: { type: String, default: "" },
    speed: { type: String, required: true }, // e.g. "300 Mbps"
    price: { type: Number, required: true },
    billingCycle: { type: String, enum: ["monthly", "quarterly", "annual"], default: "monthly" },
    category: {
      type: String,
      enum: ["home", "business", "enterprise", "leased-line"],
      default: "business",
    },
    features: [{ type: String }],
    featured: { type: Boolean, default: false },
    ctaLabel: { type: String, default: "Get Connected" },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Plan", planSchema);
