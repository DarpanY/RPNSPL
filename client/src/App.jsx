import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminPlans from "./pages/admin/AdminPlans.jsx";
import AdminTestimonials from "./pages/admin/AdminTestimonials.jsx";
import AdminStats from "./pages/admin/AdminStats.jsx";
import AdminIndustries from "./pages/admin/AdminIndustries.jsx";
import AdminCoverage from "./pages/admin/AdminCoverage.jsx";
import AdminMessages from "./pages/admin/AdminMessages.jsx";
import AdminSettings from "./pages/admin/AdminSettings.jsx";
import RequireAuth from "./pages/admin/RequireAuth.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="plans" element={<AdminPlans />} />
        <Route path="testimonials" element={<AdminTestimonials />} />
        <Route path="stats" element={<AdminStats />} />
        <Route path="industries" element={<AdminIndustries />} />
        <Route path="coverage" element={<AdminCoverage />} />
        <Route path="messages" element={<AdminMessages />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}
