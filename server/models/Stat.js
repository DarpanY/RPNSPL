import mongoose from "mongoose";

const statSchema = new mongoose.Schema(
  {
    label: { type: String, required: true }, // "Years of Excellence"
    value: { type: String, required: true }, // "15" (numeric part, animated)
    suffix: { type: String, default: "" }, // "+", "%", "×7"
    icon: { type: String, default: "" }, // icon key used by frontend
    section: {
      type: String,
      enum: ["hero", "enterprise"],
      default: "enterprise",
    },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Stat", statSchema);
