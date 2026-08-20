import AdminCrudPage from "./components/AdminCrudPage.jsx";

export default function AdminCoverage() {
  return (
    <AdminCrudPage
      title="Coverage Areas"
      description="Manage the cities and nodes shown on the interactive coverage map."
      endpoint="/coverage"
      emptyItem={{
        city: "",
        state: "Madhya Pradesh",
        lat: "",
        lng: "",
        coveragePercent: "",
        status: "live",
        isHub: false,
        order: 0,
        active: true,
      }}
      fields={[
        { key: "city", label: "City", required: true },
        { key: "state", label: "State" },
        { key: "lat", label: "Latitude", type: "number", required: true },
        { key: "lng", label: "Longitude", type: "number", required: true },
        { key: "coveragePercent", label: "Coverage %", type: "number" },
        { key: "status", label: "Status", type: "select", options: ["live", "expanding", "planned"] },
        { key: "isHub", label: "Hub / Headquarters", type: "checkbox", checkboxLabel: "Mark as primary hub (e.g. Indore)" },
        { key: "order", label: "Display Order", type: "number" },
        { key: "active", label: "Active", type: "checkbox", checkboxLabel: "Visible on map" },
      ]}
      columns={[
        { key: "city", label: "City" },
        { key: "coveragePercent", label: "Coverage", render: (i) => `${i.coveragePercent}%` },
        { key: "status", label: "Status" },
        { key: "isHub", label: "Hub", render: (i) => (i.isHub ? "★" : "—") },
      ]}
    />
  );
}
