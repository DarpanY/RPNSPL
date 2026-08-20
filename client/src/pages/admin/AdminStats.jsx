import AdminCrudPage from "./components/AdminCrudPage.jsx";

export default function AdminStats() {
  return (
    <AdminCrudPage
      title="Statistics"
      description="Manage the animated counters shown in the hero and enterprise stats sections."
      endpoint="/stats"
      emptyItem={{ label: "", value: "", suffix: "", section: "enterprise", order: 0, active: true }}
      fields={[
        { key: "label", label: "Label (e.g. Years in Business)", required: true },
        { key: "value", label: "Value (e.g. 15 or 99.99)", required: true },
        { key: "suffix", label: "Suffix (e.g. +, %, ×7)" },
        { key: "section", label: "Section", type: "select", options: ["hero", "enterprise"] },
        { key: "order", label: "Display Order", type: "number" },
        { key: "active", label: "Active", type: "checkbox", checkboxLabel: "Visible on website" },
      ]}
      columns={[
        { key: "label", label: "Label" },
        { key: "value", label: "Value", render: (i) => `${i.value}${i.suffix || ""}` },
        { key: "section", label: "Section" },
        { key: "active", label: "Status", render: (i) => (i.active ? "Live" : "Hidden") },
      ]}
    />
  );
}
