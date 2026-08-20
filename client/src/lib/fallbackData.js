export const fallbackSettings = {
  hero: {
    eyebrow: "RPNSPL // Enterprise Fiber Network",
    headline: "The Future of Fiber Internet.",
    subheading:
      "Enterprise-grade fiber connectivity engineered for Indore's most demanding businesses — redundant, symmetric, and monitored around the clock.",
    primaryCtaLabel: "Get Connection",
    secondaryCtaLabel: "View Plans",
  },
  trustedLogos: [
    { name: "Vertex Manufacturing", logoUrl: "" },
    { name: "Meridian Hospitals", logoUrl: "" },
    { name: "Northbridge Financial", logoUrl: "" },
    { name: "Indore Municipal Corp", logoUrl: "" },
    { name: "Aster Realty", logoUrl: "" },
  ],
  company: {
    legalName: "Rajesh Patel Net Services Pvt. Ltd.",
    shortName: "RPNSPL",
    foundedYear: 2008,
    addressLine1: "10/5 M.G. Road, Behind HDFC House",
    addressLine2: "Indore – 452001, Madhya Pradesh",
    phone: "+91 731 4026313",
    email: "info@rpnspl.com",
  },
  techGallery: [
    { title: "Network Operations Center", caption: "24×7 monitored NOC in Indore" },
    { title: "Data Center", caption: "Tier-3 redundant data center" },
    { title: "Optical Fiber Backbone", caption: "STM4+ high-capacity backbone" },
    { title: "Wireless Tower", caption: "100% wireless redundancy layer" },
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
};

export const fallbackHeroStats = [
  { label: "Years", value: "15", suffix: "+" },
  { label: "City Coverage", value: "85", suffix: "%" },
  { label: "Uptime", value: "99.99", suffix: "%" },
  { label: "Wireless Redundancy", value: "100", suffix: "%" },
];

export const fallbackEnterpriseStats = [
  { label: "Years in Business", value: "15", suffix: "+" },
  { label: "Enterprise Clients", value: "5000", suffix: "+" },
  { label: "Core Bandwidth", value: "STM4", suffix: "+" },
  { label: "Fiber Coverage", value: "85", suffix: "%" },
  { label: "Network Operations", value: "24", suffix: "×7" },
  { label: "Guaranteed Uptime", value: "99.99", suffix: "%" },
];

export const fallbackSolutions = [
  { title: "Internet Leased Line", desc: "Dedicated, uncontended bandwidth with symmetric speeds.", size: "lg" },
  { title: "Corporate Broadband", desc: "High-speed shared fiber for offices of any size.", size: "sm" },
  { title: "Managed WiFi", desc: "Enterprise wireless with guest isolation & analytics.", size: "sm" },
  { title: "Data Connectivity", desc: "Point-to-point and MPLS links between your sites.", size: "sm" },
  { title: "Cloud Services", desc: "Direct, low-latency cloud on-ramps.", size: "md" },
  { title: "Hosting", desc: "Colocation and managed hosting from our Indore data center.", size: "sm" },
  { title: "Domain Registration", desc: "Register and manage your domain portfolio.", size: "sm" },
];

export const fallbackPlans = [
  {
    name: "Business Fiber 100",
    tagline: "For growing teams",
    speed: "100 Mbps",
    price: 4999,
    features: ["Symmetric upload/download", "99.9% SLA", "Business-hours support", "Static IP included"],
  },
  {
    name: "Business Fiber 300",
    tagline: "Our most popular tier",
    speed: "300 Mbps",
    price: 9999,
    featured: true,
    features: ["Symmetric upload/download", "99.95% SLA", "24×7 priority support", "2 Static IPs", "Free installation"],
  },
  {
    name: "Enterprise Leased Line",
    tagline: "Dedicated, uncontended bandwidth",
    speed: "1 Gbps",
    price: 24999,
    features: ["Dedicated fiber leased line", "99.99% uptime SLA", "24×7 NOC monitoring", "Redundant wireless backup"],
  },
];

export const fallbackIndustries = [
  { name: "Government", description: "Secure, compliant connectivity for public institutions." },
  { name: "IT", description: "Low-latency backbone for dev, staging and production." },
  { name: "Hospitals", description: "Redundant uptime for critical care systems." },
  { name: "Education", description: "Campus-wide fiber for classrooms and research." },
  { name: "Real Estate", description: "Fiber-ready infrastructure for new developments." },
  { name: "Manufacturing", description: "Reliable connectivity across plant floors." },
  { name: "Banking", description: "Encrypted, monitored links for financial data." },
  { name: "Corporate", description: "Scalable bandwidth for growing headcounts." },
];

export const fallbackTestimonials = [
  {
    clientName: "Rohit Malhotra",
    designation: "IT Director",
    company: "Vertex Manufacturing",
    quote: "RPNSPL rebuilt how our plant floor stays connected. Uptime has been flawless for two years running.",
    rating: 5,
  },
  {
    clientName: "Ananya Deshmukh",
    designation: "Operations Head",
    company: "Meridian Hospitals",
    quote: "Zero downtime during our ICU expansion. Their NOC caught a fiber cut before we even noticed a blip.",
    rating: 5,
  },
  {
    clientName: "Karan Sethi",
    designation: "CTO",
    company: "Northbridge Financial",
    quote: "The dedicated leased line gives us the latency guarantees our trading desk needs.",
    rating: 5,
  },
];

export const fallbackCoverage = [
  { city: "Indore", lat: 22.7196, lng: 75.8577, coveragePercent: 85, isHub: true },
  { city: "Bhopal", lat: 23.2599, lng: 77.4126, coveragePercent: 40 },
  { city: "Ujjain", lat: 23.1793, lng: 75.7849, coveragePercent: 30 },
  { city: "Dewas", lat: 22.9676, lng: 76.0534, coveragePercent: 25 },
  { city: "Pithampur", lat: 22.6067, lng: 75.6869, coveragePercent: 60 },
  { city: "Ratlam", lat: 23.3315, lng: 75.0367, coveragePercent: 10 },
];
