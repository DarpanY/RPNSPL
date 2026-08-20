import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Tag, MessageSquareQuote, BarChart3, Building2,
  MapPinned, Mail, Settings, LogOut, ExternalLink,
} from "lucide-react";

const navItems = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/plans", label: "Plans", icon: Tag },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { to: "/admin/stats", label: "Statistics", icon: BarChart3 },
  { to: "/admin/industries", label: "Industries", icon: Building2 },
  { to: "/admin/coverage", label: "Coverage Areas", icon: MapPinned },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/admin/settings", label: "Site Settings", icon: Settings },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("rpnspl_admin_token");
    navigate("/admin/login");
  }

  return (
    <div className="min-h-screen bg-primary flex">
      <aside className="w-64 shrink-0 border-r border-hairline bg-secondary/60 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-hairline">
          <img src="/logo.png" alt="RPNSPL" className="h-8 w-auto rounded-md bg-white/95 px-1.5 py-1" />
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 h-10 rounded-xl text-sm transition-colors ${
                  isActive
                    ? "bg-gradient-to-r from-accent/20 to-accent2/20 text-white border border-accent2/25"
                    : "text-ink/65 hover:text-white hover:bg-white/5"
                }`
              }
            >
              <item.icon size={16} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-hairline space-y-1">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-4 h-10 rounded-xl text-sm text-ink/65 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ExternalLink size={16} /> View Website
          </a>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 h-10 rounded-xl text-sm text-red-400/80 hover:text-red-300 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
