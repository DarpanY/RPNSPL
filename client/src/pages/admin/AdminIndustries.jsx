import AdminCrudPage from "./components/AdminCrudPage.jsx";

export default function AdminIndustries() {
  return (
    <AdminCrudPage
      title="Industries Served"
      description="Manage the horizontal scrolling industry cards."
      endpoint="/industries"
      emptyItem={{ name: "", description: "", imageUrl: "", order: 0, active: true }}
      fields={[
        { key: "name", label: "Industry Name", required: true },
        { key: "description", label: "Description", type: "textarea" },
        { key: "imageUrl", label: "Image URL (optional)" },
        { key: "order", label: "Display Order", type: "number" },
        { key: "active", label: "Active", type: "checkbox", checkboxLabel: "Visible on website" },
      ]}
      columns={[
        { key: "name", label: "Name" },
        { key: "description", label: "Description", render: (i) => (i.description?.length > 60 ? i.description.slice(0, 60) + "…" : i.description) },
        { key: "active", label: "Status", render: (i) => (i.active ? "Live" : "Hidden") },
      ]}
    />
  );
}
