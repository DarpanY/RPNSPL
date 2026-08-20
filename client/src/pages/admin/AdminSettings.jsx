import { useEffect, useState } from "react";
import { Save, Plus, Trash2, KeyRound } from "lucide-react";
import api from "../../lib/api";

function Section({ title, description, children }) {
  return (
    <div className="glass rounded-2xl p-7 mb-6">
      <h2 className="font-display font-semibold text-ink text-lg mb-1">{title}</h2>
      {description && <p className="text-muted text-xs mb-5">{description}</p>}
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function TextInput({ label, ...props }) {
  return (
    <div>
      <label className="text-xs text-muted uppercase tracking-wide mb-2 block">{label}</label>
      <input
        {...props}
        className="w-full h-11 rounded-xl bg-white/5 border border-hairline px-4 text-sm text-ink outline-none focus:border-accent2 transition-colors"
      />
    </div>
  );
}

export default function AdminSettings() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const [pwStatus, setPwStatus] = useState("");

  useEffect(() => {
    api.get("/settings").then((res) => setSettings(res.data));
  }, []);

  if (!settings) {
    return <div className="p-10 text-muted text-sm">Loading settings…</div>;
  }

  function update(path, value) {
    setSaved(false);
    setSettings((prev) => {
      const clone = structuredClone(prev);
      const keys = path.split(".");
      let obj = clone;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return clone;
    });
  }

  function updateListItem(listPath, index, key, value) {
    setSaved(false);
    setSettings((prev) => {
      const clone = structuredClone(prev);
      const keys = listPath.split(".");
      let obj = clone;
      for (const k of keys) obj = obj[k];
      obj[index][key] = value;
      return clone;
    });
  }

  function addListItem(listPath, template) {
    setSettings((prev) => {
      const clone = structuredClone(prev);
      const keys = listPath.split(".");
      let obj = clone;
      for (const k of keys) obj = obj[k];
      obj.push(template);
      return clone;
    });
  }

  function removeListItem(listPath, index) {
    setSettings((prev) => {
      const clone = structuredClone(prev);
      const keys = listPath.split(".");
      let obj = clone;
      for (const k of keys) obj = obj[k];
      obj.splice(index, 1);
      return clone;
    });
  }

  async function saveSettings(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.put("/settings", settings);
      setSettings(res.data);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  async function changePassword(e) {
    e.preventDefault();
    setPwStatus("saving");
    try {
      await api.post("/auth/change-password", pw);
      setPwStatus("done");
      setPw({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setPwStatus(err.response?.data?.message || "Failed to update password.");
    }
  }

  return (
    <div className="p-8 sm:p-10 max-w-4xl">
      <h1 className="font-display font-bold text-2xl text-ink mb-1">Site Settings</h1>
      <p className="text-muted text-sm mb-8">Everything that isn't a list — hero copy, company info, footer.</p>

      <form onSubmit={saveSettings}>
        <Section title="Hero Section" description="The headline visitors see first.">
          <TextInput label="Eyebrow Text" value={settings.hero.eyebrow} onChange={(e) => update("hero.eyebrow", e.target.value)} />
          <TextInput label="Headline" value={settings.hero.headline} onChange={(e) => update("hero.headline", e.target.value)} />
          <div>
            <label className="text-xs text-muted uppercase tracking-wide mb-2 block">Subheading</label>
            <textarea
              rows={3}
              value={settings.hero.subheading}
              onChange={(e) => update("hero.subheading", e.target.value)}
              className="w-full rounded-xl bg-white/5 border border-hairline px-4 py-3 text-sm text-ink outline-none focus:border-accent2 resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <TextInput label="Primary CTA Label" value={settings.hero.primaryCtaLabel} onChange={(e) => update("hero.primaryCtaLabel", e.target.value)} />
            <TextInput label="Secondary CTA Label" value={settings.hero.secondaryCtaLabel} onChange={(e) => update("hero.secondaryCtaLabel", e.target.value)} />
          </div>
        </Section>

        <Section title="Company Information" description="Shown in the contact section and footer.">
          <TextInput label="Legal Name" value={settings.company.legalName} onChange={(e) => update("company.legalName", e.target.value)} />
          <div className="grid grid-cols-2 gap-4">
            <TextInput label="Short Name" value={settings.company.shortName} onChange={(e) => update("company.shortName", e.target.value)} />
            <TextInput label="Founded Year" type="number" value={settings.company.foundedYear} onChange={(e) => update("company.foundedYear", Number(e.target.value))} />
          </div>
          <TextInput label="Address Line 1" value={settings.company.addressLine1} onChange={(e) => update("company.addressLine1", e.target.value)} />
          <TextInput label="Address Line 2" value={settings.company.addressLine2} onChange={(e) => update("company.addressLine2", e.target.value)} />
          <div className="grid grid-cols-2 gap-4">
            <TextInput label="Phone" value={settings.company.phone} onChange={(e) => update("company.phone", e.target.value)} />
            <TextInput label="Email" value={settings.company.email} onChange={(e) => update("company.email", e.target.value)} />
          </div>
        </Section>

        <Section title="Featured Companies" description="Logos shown in the Featured Clients section. Upload an image via the site (or host it elsewhere) and paste its URL — leave blank to show a monogram badge instead.">
          {settings.trustedLogos.map((logo, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-center">
              <input
                value={logo.name}
                onChange={(e) => updateListItem("trustedLogos", i, "name", e.target.value)}
                className="h-11 rounded-xl bg-white/5 border border-hairline px-4 text-sm text-ink outline-none focus:border-accent2"
                placeholder="Company name"
              />
              <input
                value={logo.logoUrl || ""}
                onChange={(e) => updateListItem("trustedLogos", i, "logoUrl", e.target.value)}
                className="h-11 rounded-xl bg-white/5 border border-hairline px-4 text-sm text-ink outline-none focus:border-accent2"
                placeholder="Logo image URL (optional)"
              />
              <button type="button" onClick={() => removeListItem("trustedLogos", i)} className="h-9 w-9 rounded-lg flex items-center justify-center text-red-400/70 hover:bg-red-500/10 transition shrink-0">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          <button type="button" onClick={() => addListItem("trustedLogos", { name: "", logoUrl: "" })} className="inline-flex items-center gap-2 text-sm text-accent2 hover:text-white transition-colors">
            <Plus size={14} /> Add Company
          </button>
        </Section>

        <Section title="Footer">
          <TextInput label="Newsletter Heading" value={settings.footer.newsletterHeading} onChange={(e) => update("footer.newsletterHeading", e.target.value)} />

          <div>
            <p className="text-xs text-muted uppercase tracking-wide mb-2">Quick Links</p>
            {settings.footer.quickLinks.map((l, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-center mb-3">
                <input value={l.label} onChange={(e) => updateListItem("footer.quickLinks", i, "label", e.target.value)} className="h-10 rounded-lg bg-white/5 border border-hairline px-3 text-sm text-ink outline-none focus:border-accent2" placeholder="Label" />
                <input value={l.url} onChange={(e) => updateListItem("footer.quickLinks", i, "url", e.target.value)} className="h-10 rounded-lg bg-white/5 border border-hairline px-3 text-sm text-ink outline-none focus:border-accent2" placeholder="URL" />
                <button type="button" onClick={() => removeListItem("footer.quickLinks", i)} className="h-9 w-9 rounded-lg flex items-center justify-center text-red-400/70 hover:bg-red-500/10 transition">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            <button type="button" onClick={() => addListItem("footer.quickLinks", { label: "", url: "" })} className="inline-flex items-center gap-2 text-sm text-accent2 hover:text-white transition-colors">
              <Plus size={14} /> Add Link
            </button>
          </div>
        </Section>

        <div className="flex items-center gap-4 sticky bottom-6">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-gradient-to-r from-accent to-accent2 text-primary font-semibold hover:brightness-110 transition disabled:opacity-60"
          >
            <Save size={16} /> {saving ? "Saving…" : "Save All Settings"}
          </button>
          {saved && <span className="text-accent2 text-sm">Saved.</span>}
        </div>
      </form>

      <Section title="Change Admin Password" description="Update the password for your admin account.">
        <form onSubmit={changePassword} className="space-y-4">
          <TextInput
            label="Current Password"
            type="password"
            value={pw.currentPassword}
            onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })}
            required
          />
          <TextInput
            label="New Password"
            type="password"
            value={pw.newPassword}
            onChange={(e) => setPw({ ...pw, newPassword: e.target.value })}
            required
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl glass-light text-ink text-sm font-semibold hover:bg-white/10 transition"
          >
            <KeyRound size={15} /> Update Password
          </button>
          {pwStatus === "done" && <p className="text-accent2 text-xs">Password updated.</p>}
          {pwStatus && pwStatus !== "saving" && pwStatus !== "done" && <p className="text-red-400 text-xs">{pwStatus}</p>}
        </form>
      </Section>
    </div>
  );
}
