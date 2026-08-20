import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true },
    designation: { type: String, default: "" },
    company: { type: String, default: "" },
    companyLogoUrl: { type: String, default: "" },
    quote: { type: String, required: true },
    videoUrl: { type: String, default: "" },
    avatarUrl: { type: String, default: "" },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Testimonial", testimonialSchema);
