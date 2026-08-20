import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Tag, MessageSquareQuote, Building2, MapPinned, Mail, Users } from "lucide-react";
import api from "../../lib/api";

const cards = [
  { key: "plans", label: "Plans", icon: Tag, to: "/admin/plans" },
  { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote, to: "/admin/testimonials" },
  { key: "industries", label: "Industries", icon: Building2, to: "/admin/industries" },
  { key: "coverageAreas", label: "Coverage Areas", icon: MapPinned, to: "/admin/coverage" },
  { key: "newMessages", label: "New Messages", icon: Mail, to: "/admin/messages" },
  { key: "admins", label: "Admin Users", icon: Users, to: "/admin/settings" },
];

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    api.get("/dashboard/summary").then((res) => setSummary(res.data));
  }, []);

  return (
    <div className="p-8 sm:p-10 max-w-6xl">
      <h1 className="font-display font-bold text-2xl text-ink mb-1">Dashboard</h1>
      <p className="text-muted text-sm mb-8">Everything on the RPNSPL site, in one place.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {cards.map((c) => (
          <Link
            key={c.key}
            to={c.to}
            className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-colors"
          >
            <c.icon size={20} className="text-accent2 mb-4" />
            <p className="font-display font-extrabold text-3xl text-white">
              {summary ? summary.counts[c.key] : "—"}
            </p>
            <p className="text-muted text-sm mt-1">{c.label}</p>
          </Link>
        ))}
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-semibold text-ink text-lg">Recent Messages</h2>
          <Link to="/admin/messages" className="text-accent2 text-sm hover:text-white transition-colors">
            View all →
          </Link>
        </div>
        <div className="space-y-3">
          {summary?.recentMessages?.length ? (
            summary.recentMessages.map((m) => (
              <div key={m._id} className="flex items-start justify-between gap-4 py-3 border-t border-hairline first:border-t-0">
                <div>
                  <p className="text-ink text-sm font-medium">{m.name} <span className="text-muted font-normal">— {m.subject}</span></p>
                  <p className="text-muted text-xs mt-1 line-clamp-1 max-w-lg">{m.message}</p>
                </div>
                <span className="text-xs text-muted shrink-0">{new Date(m.createdAt).toLocaleDateString()}</span>
              </div>
            ))
          ) : (
            <p className="text-muted text-sm py-6 text-center">No messages yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
