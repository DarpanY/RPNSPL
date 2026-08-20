import axios from "axios";

// Same-origin "/api" works when one server serves both the built React app
// and the API (e.g. the single-app Hostinger deployment). If the frontend is
// hosted separately (Netlify, Vercel, etc.), set VITE_API_URL to the full
// backend URL, e.g. https://api.rpnspl.com/api
const baseURL = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("rpnspl_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && window.location.pathname.startsWith("/admin")) {
      localStorage.removeItem("rpnspl_admin_token");
      if (window.location.pathname !== "/admin/login") {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(err);
  }
);

export default api;