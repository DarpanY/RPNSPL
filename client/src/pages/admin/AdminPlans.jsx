import AdminCrudPage from "./components/AdminCrudPage.jsx";

export default function AdminPlans() {
  return (
    <AdminCrudPage
      title="Plans"
      description="Manage every pricing plan shown on the homepage."
      endpoint="/plans"
      emptyItem={{
        name: "",
        tagline: "",
        speed: "",
        price: "",
        billingCycle: "monthly",
        category: "business",
        features: "",
        featured: false,
        ctaLabel: "Get Connected",
        order: 0,
        active: true,
      }}
      fields={[
        { key: "name", label: "Plan Name", required: true },
        { key: "tagline", label: "Tagline" },
        { key: "speed", label: "Speed (e.g. 300 Mbps)", required: true },
        { key: "price", label: "Price (₹ / month)", type: "number", required: true },
        { key: "category", label: "Category", type: "select", options: ["home", "business", "enterprise", "leased-line"] },
        { key: "features", label: "Features", type: "tags", hint: "Comma separated — shown as a checklist." },
        { key: "ctaLabel", label: "Button Label" },
        { key: "featured", label: "Featured", type: "checkbox", checkboxLabel: "Highlight as most popular" },
        { key: "order", label: "Display Order", type: "number" },
        { key: "active", label: "Active", type: "checkbox", checkboxLabel: "Visible on website" },
      ]}
      columns={[
        { key: "name", label: "Name" },
        { key: "speed", label: "Speed" },
        { key: "price", label: "Price", render: (i) => `₹${Number(i.price).toLocaleString("en-IN")}` },
        { key: "featured", label: "Featured", render: (i) => (i.featured ? "★ Yes" : "—") },
        { key: "active", label: "Status", render: (i) => (i.active ? "Live" : "Hidden") },
      ]}
    />
  );
}
