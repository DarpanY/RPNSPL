import mongoose from "mongoose";

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    company: { type: String, default: "" },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, default: "General Enquiry" },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "in-progress", "resolved", "archived"],
      default: "new",
    },
    source: { type: String, default: "website" }, // website, availability-check, quick-pay-support
    ipAddress: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("ContactMessage", contactMessageSchema);
