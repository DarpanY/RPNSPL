import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import api from "../../lib/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("rpnspl_admin_token", res.data.token);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-fiber-gradient bg-grid-glow flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center mb-8">
          <img src="/logo.png" alt="RPNSPL" className="h-40 w-auto rounded-lg px-2.5 py-1.5" />
        </div>

        <form onSubmit={submit} className="glass rounded-3xl p-8 space-y-5">
          <h1 className="font-display font-semibold text-xl text-ink text-center mb-1">Admin Sign In</h1>
          <p className="text-muted text-xs text-center mb-4">Manage every part of the RPNSPL website.</p>

          <div>
            <label className="text-xs text-muted uppercase tracking-wide mb-2 block">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 rounded-xl bg-white/5 border border-hairline px-4 text-sm text-ink placeholder:text-muted focus:border-accent2 outline-none transition-colors"
              placeholder="admin@rpnspl.com"
            />
          </div>
          <div>
            <label className="text-xs text-muted uppercase tracking-wide mb-2 block">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 rounded-xl bg-white/5 border border-hairline px-4 text-sm text-ink placeholder:text-muted focus:border-accent2 outline-none transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-400 text-xs">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-accent to-accent2 font-semibold text-primary hover:brightness-110 transition disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? "Signing in…" : (<>Sign In <LogIn size={16} /></>)}
          </button>
        </form>

        <p className="text-center text-muted text-xs mt-6">
          <a href="/" className="hover:text-white transition-colors">← Back to website</a>
        </p>
      </div>
    </div>
  );
}
