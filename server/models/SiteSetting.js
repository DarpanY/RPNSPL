import mongoose from "mongoose";

// Singleton document (there will only ever be one row with key "main")
// holds all editable, non-collection content on the site: hero copy,
// company info, featured client logos, footer links.
const siteSettingSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },

    hero: {
      eyebrow: { type: String, default: "RPNSPL // Enterprise Fiber Network" },
      headline: { type: String, default: "The Future of Fiber Internet." },
      subheading: {
        type: String,
        default:
          "Enterprise-grade fiber connectivity engineered for Indore's most demanding businesses — redundant, symmetric, and monitored around the clock.",
      },
      primaryCtaLabel: { type: String, default: "Get Connection" },
      secondaryCtaLabel: { type: String, default: "View Plans" },
    },

    trustedLogos: [
      {
        name: String,
        logoUrl: String,
      },
    ],

    company: {
      legalName: { type: String, default: "Rajesh Patel Net Services Pvt. Ltd." },
      shortName: { type: String, default: "RPNSPL" },
      foundedYear: { type: Number, default: 2008 },
      addressLine1: { type: String, default: "10/5 M.G. Road, Behind HDFC House" },
      addressLine2: { type: String, default: "Indore – 452001, Madhya Pradesh" },
      phone: { type: String, default: "+91 731 4026313" },
      email: { type: String, default: "info@rpnspl.com" },
      mapEmbedUrl: { type: String, default: "" },
    },

    footer: {
      newsletterHeading: { type: String, default: "Stay ahead of the network." },
      quickLinks: [{ label: String, url: String }],
      socialLinks: [{ platform: String, url: String }],
      certifications: [{ label: String, imageUrl: String }],
    },
  },
  { timestamps: true }
);

export default mongoose.model("SiteSetting", siteSettingSchema);
