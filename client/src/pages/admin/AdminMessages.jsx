import { useEffect, useState } from "react";
import { Trash2, Mail, Phone, Building } from "lucide-react";
import api from "../../lib/api";

const statusColors = {
  new: "bg-accent2/20 text-accent2",
  "in-progress": "bg-amber-400/20 text-amber-300",
  resolved: "bg-emerald-400/20 text-emerald-300",
  archived: "bg-white/10 text-muted",
};

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await api.get("/contact", { params: filter ? { status: filter } : {} });
    setMessages(res.data);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  async function updateStatus(id, status) {
    await api.put(`/contact/${id}`, { status });
    setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, status } : m)));
  }

  async function remove(id) {
    if (!confirm("Delete this message permanently?")) return;
    await api.delete(`/contact/${id}`);
    setMessages((prev) => prev.filter((m) => m._id !== id));
  }

  return (
    <div className="p-8 sm:p-10 max-w-5xl">
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-ink mb-1">Messages</h1>
          <p className="text-muted text-sm">Contact form and availability-check submissions.</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="h-10 rounded-xl bg-white/5 border border-hairline px-4 text-sm text-ink outline-none focus:border-accent2"
        >
          <option value="" className="bg-secondary">All statuses</option>
          <option value="new" className="bg-secondary">New</option>
          <option value="in-progress" className="bg-secondary">In Progress</option>
          <option value="resolved" className="bg-secondary">Resolved</option>
          <option value="archived" className="bg-secondary">Archived</option>
        </select>
      </div>

      <div className="space-y-4">
        {loading ? (
          <p className="text-muted text-sm text-center py-10">Loading…</p>
        ) : messages.length === 0 ? (
          <p className="text-muted text-sm text-center py-10">No messages found.</p>
        ) : (
          messages.map((m) => (
            <div key={m._id} className="glass rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="text-ink font-medium">{m.name}</p>
                  <p className="text-muted text-xs mt-0.5">{m.subject} · {new Date(m.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={m.status}
                    onChange={(e) => updateStatus(m._id, e.target.value)}
                    className={`h-8 rounded-full px-3 text-xs font-medium border-0 outline-none ${statusColors[m.status]}`}
                  >
                    <option value="new">New</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="archived">Archived</option>
                  </select>
                  <button onClick={() => remove(m._id)} className="h-8 w-8 rounded-lg flex items-center justify-center text-red-400/70 hover:text-red-300 hover:bg-red-500/10 transition" aria-label="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p className="text-ink/80 text-sm leading-relaxed mb-4">{m.message}</p>

              <div className="flex flex-wrap gap-4 text-xs text-muted pt-3 border-t border-hairline">
                <span className="flex items-center gap-1.5"><Mail size={12} /> {m.email}</span>
                <span className="flex items-center gap-1.5"><Phone size={12} /> {m.phone}</span>
                {m.company && <span className="flex items-center gap-1.5"><Building size={12} /> {m.company}</span>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
