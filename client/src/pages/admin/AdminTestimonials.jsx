import AdminCrudPage from "./components/AdminCrudPage.jsx";

export default function AdminTestimonials() {
  return (
    <AdminCrudPage
      title="Testimonials"
      description="Manage the client quotes shown in the testimonials carousel."
      endpoint="/testimonials"
      emptyItem={{
        clientName: "",
        designation: "",
        company: "",
        quote: "",
        videoUrl: "",
        avatarUrl: "",
        rating: 5,
        order: 0,
        active: true,
      }}
      fields={[
        { key: "clientName", label: "Client Name", required: true },
        { key: "designation", label: "Designation" },
        { key: "company", label: "Company" },
        { key: "quote", label: "Quote", type: "textarea", required: true },
        { key: "rating", label: "Rating", type: "select", options: ["5", "4", "3", "2", "1"] },
        { key: "videoUrl", label: "Video URL (optional)" },
        { key: "avatarUrl", label: "Avatar Image URL (optional)" },
        { key: "order", label: "Display Order", type: "number" },
        { key: "active", label: "Active", type: "checkbox", checkboxLabel: "Visible on website" },
      ]}
      columns={[
        { key: "clientName", label: "Client" },
        { key: "company", label: "Company" },
        { key: "quote", label: "Quote", render: (i) => (i.quote?.length > 60 ? i.quote.slice(0, 60) + "…" : i.quote) },
        { key: "active", label: "Status", render: (i) => (i.active ? "Live" : "Hidden") },
      ]}
    />
  );
}
