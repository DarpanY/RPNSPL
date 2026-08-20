import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../../lib/api";

export default function RequireAuth({ children }) {
  const [status, setStatus] = useState("checking"); // checking | ok | fail

  useEffect(() => {
    const token = localStorage.getItem("rpnspl_admin_token");
    if (!token) {
      setStatus("fail");
      return;
    }
    api
      .get("/auth/me")
      .then(() => setStatus("ok"))
      .catch(() => setStatus("fail"));
  }, []);

  if (status === "checking") {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center text-muted text-sm">
        Verifying session…
      </div>
    );
  }

  if (status === "fail") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
