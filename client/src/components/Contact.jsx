import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { useContent } from "../lib/useContent";
import { fallbackSettings } from "../lib/fallbackData";
import api from "../lib/api";

const initialForm = { name: "", company: "", phone: "", email: "", subject: "", message: "" };

export default function Contact() {
  const { data: settings } = useContent("/settings", fallbackSettings);
  const company = settings.company || fallbackSettings.company;
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      await api.post("/contact", { ...form, subject: form.subject || "General Enquiry" });
      setStatus("sent");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative bg-fiber-gradient py-28 sm:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-14">
        {/* Left: company info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <p className="text-accent2 text-xs tracking-[0.2em] uppercase font-semibold mb-6">
            Contact
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-ink mb-8">
            Let's get your business <span className="text-gradient">connected.</span>
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="h-11 w-11 rounded-xl glass-light flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-accent2" />
              </span>
              <div>
                <p className="text-ink text-sm font-medium">Registered Office</p>
                <p className="text-muted text-sm mt-1">
                  {company.addressLine1}
                  <br />
                  {company.addressLine2}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="h-11 w-11 rounded-xl glass-light flex items-center justify-center shrink-0">
                <Phone size={18} className="text-accent2" />
              </span>
              <div>
                <p className="text-ink text-sm font-medium">Phone</p>
                <a href={`tel:${company.phone}`} className="text-muted text-sm mt-1 hover:text-white transition-colors">
                  {company.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="h-11 w-11 rounded-xl glass-light flex items-center justify-center shrink-0">
                <Mail size={18} className="text-accent2" />
              </span>
              <div>
                <p className="text-ink text-sm font-medium">Email</p>
                <a href={`mailto:${company.email}`} className="text-muted text-sm mt-1 hover:text-white transition-colors">
                  {company.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl overflow-hidden glass aspect-[4/3]">
            <MapPreview />
          </div>
        </motion.div>

        {/* Right: glass form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7 glass rounded-3xl p-8 sm:p-10"
        >
          <form onSubmit={submit} className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" value={form.name} onChange={update("name")} required />
            <Field label="Company" value={form.company} onChange={update("company")} />
            <Field label="Phone" value={form.phone} onChange={update("phone")} required type="tel" />
            <Field label="Email" value={form.email} onChange={update("email")} required type="email" />
            <div className="sm:col-span-2">
              <Field label="Subject" value={form.subject} onChange={update("subject")} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-muted uppercase tracking-wide mb-2 block">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={update("message")}
                className="w-full rounded-2xl bg-white/5 border border-hairline px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent2 outline-none transition-colors resize-none"
                placeholder="Tell us about your connectivity needs…"
              />
            </div>

            <div className="sm:col-span-2 flex items-center justify-between mt-2">
              {status === "sent" ? (
                <span className="flex items-center gap-2 text-accent2 text-sm">
                  <CheckCircle2 size={16} /> Message sent — we'll be in touch shortly.
                </span>
              ) : status === "error" ? (
                <span className="text-sm text-red-400">Something went wrong. Please try again.</span>
              ) : (
                <span />
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-7 h-12 font-semibold text-primary shadow-glow hover:brightness-110 transition disabled:opacity-60 ml-auto"
              >
                {status === "sending" ? "Sending…" : "Send Message"}
                <Send size={15} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="text-xs text-muted uppercase tracking-wide mb-2 block">{label}</label>
      <input
        {...props}
        className="w-full h-12 rounded-full bg-white/5 border border-hairline px-5 text-sm text-ink placeholder:text-muted focus:border-accent2 outline-none transition-colors"
      />
    </div>
  );
}

function MapPreview() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      <rect width="400" height="300" fill="#101828" />
      <g stroke="rgba(234,240,250,0.08)" strokeWidth="1">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="300" />
        ))}
      </g>
      <circle cx="200" cy="150" r="30" fill="rgba(34,211,238,0.15)" className="glow-pulse" />
      <circle cx="200" cy="150" r="6" fill="#22D3EE" />
      <text x="200" y="185" textAnchor="middle" fill="#8592AB" fontSize="11">
        M.G. Road, Indore
      </text>
    </svg>
  );
}
