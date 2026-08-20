import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import api from "../../../lib/api";

/**
 * fields: [{ key, label, type: 'text'|'number'|'textarea'|'checkbox'|'tags'|'select', options?, required? }]
 * columns: [{ key, label, render?(item) }]  — what shows in the table
 */
export default function AdminCrudPage({ title, description, endpoint, fields, columns, emptyItem }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | {} (new) | item (edit)
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    const res = await api.get(`${endpoint}?all=true`);
    setItems(res.data);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint]);

  function openNew() {
    setError("");
    setEditing({ ...emptyItem });
  }

  function openEdit(item) {
    setError("");
    const clone = { ...item };
    // convert arrays to comma strings for tag fields
    fields.forEach((f) => {
      if (f.type === "tags" && Array.isArray(clone[f.key])) {
        clone[f.key] = clone[f.key].join(", ");
      }
    });
    setEditing(clone);
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const payload = { ...editing };
    fields.forEach((f) => {
      if (f.type === "tags" && typeof payload[f.key] === "string") {
        payload[f.key] = payload[f.key]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }
      if (f.type === "number") payload[f.key] = Number(payload[f.key]);
    });

    try {
      if (editing._id) {
        await api.put(`${endpoint}/${editing._id}`, payload);
      } else {
        await api.post(endpoint, payload);
      }
      setEditing(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(item) {
    if (!confirm(`Delete "${item.name || item.title || item.clientName || item.city || item.label}"? This can't be undone.`)) return;
    await api.delete(`${endpoint}/${item._id}`);
    await load();
  }

  return (
    <div className="p-8 sm:p-10 max-w-6xl">
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-ink mb-1">{title}</h1>
          {description && <p className="text-muted text-sm">{description}</p>}
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-gradient-to-r from-accent to-accent2 text-primary text-sm font-semibold hover:brightness-110 transition shrink-0"
        >
          <Plus size={16} /> Add New
        </button>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-hairline text-left text-muted text-xs uppercase tracking-wide">
              {columns.map((c) => (
                <th key={c.key} className="px-6 py-4 font-medium">{c.label}</th>
              ))}
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={columns.length + 1} className="px-6 py-10 text-center text-muted">Loading…</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={columns.length + 1} className="px-6 py-10 text-center text-muted">Nothing here yet. Click "Add New" to create one.</td></tr>
            ) : (
              items.map((item) => (
                <tr key={item._id} className="border-b border-hairline last:border-0 hover:bg-white/[0.03] transition-colors">
                  {columns.map((c) => (
                    <td key={c.key} className="px-6 py-4 text-ink/85">
                      {c.render ? c.render(item) : String(item[c.key] ?? "")}
                    </td>
                  ))}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(item)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink/60 hover:text-white hover:bg-white/10 transition" aria-label="Edit">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => remove(item)} className="h-8 w-8 rounded-lg flex items-center justify-center text-red-400/70 hover:text-red-300 hover:bg-red-500/10 transition" aria-label="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg glass rounded-3xl p-7 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-semibold text-lg text-ink">
                {editing._id ? "Edit" : "Add"} {title.replace(/s$/, "")}
              </h2>
              <button onClick={() => setEditing(null)} className="text-muted hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={save} className="space-y-4">
              {fields.map((f) => (
                <div key={f.key}>
                  <label className="text-xs text-muted uppercase tracking-wide mb-2 block">{f.label}</label>
                  {f.type === "textarea" ? (
                    <textarea
                      rows={3}
                      required={f.required}
                      value={editing[f.key] ?? ""}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      className="w-full rounded-xl bg-white/5 border border-hairline px-4 py-3 text-sm text-ink outline-none focus:border-accent2 transition-colors resize-none"
                    />
                  ) : f.type === "checkbox" ? (
                    <label className="flex items-center gap-2 text-sm text-ink/80">
                      <input
                        type="checkbox"
                        checked={!!editing[f.key]}
                        onChange={(e) => setEditing({ ...editing, [f.key]: e.target.checked })}
                        className="h-4 w-4 accent-accent2"
                      />
                      {f.checkboxLabel || "Enabled"}
                    </label>
                  ) : f.type === "select" ? (
                    <select
                      value={editing[f.key] ?? f.options?.[0]}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      className="w-full h-11 rounded-xl bg-white/5 border border-hairline px-4 text-sm text-ink outline-none focus:border-accent2 transition-colors"
                    >
                      {f.options.map((o) => (
                        <option key={o} value={o} className="bg-secondary">{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={f.type === "number" ? "number" : "text"}
                      required={f.required}
                      value={editing[f.key] ?? ""}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      placeholder={f.placeholder}
                      className="w-full h-11 rounded-xl bg-white/5 border border-hairline px-4 text-sm text-ink outline-none focus:border-accent2 transition-colors"
                    />
                  )}
                  {f.hint && <p className="text-[11px] text-muted mt-1.5">{f.hint}</p>}
                </div>
              ))}

              {error && <p className="text-red-400 text-xs">{error}</p>}

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setEditing(null)} className="h-11 px-5 rounded-xl text-sm text-ink/70 hover:text-white transition-colors">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-gradient-to-r from-accent to-accent2 text-primary text-sm font-semibold hover:brightness-110 transition disabled:opacity-60"
                >
                  <Save size={15} /> {saving ? "Saving…" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
