import { motion } from "framer-motion";
import { Cable, Wifi, Building2, Share2, Radio, Server, Cloud, Globe } from "lucide-react";

const icons = {
  "Internet Leased Line": Cable,
  "Corporate Broadband": Wifi,
  "Managed WiFi": Radio,
  "Data Connectivity": Share2,
  "Cloud Services": Cloud,
  "Hosting": Server,
  "Domain Registration": Globe,
};

const solutions = [
  { title: "Internet Leased Line", desc: "Dedicated, uncontended bandwidth with symmetric speeds and a hard SLA.", span: "lg:col-span-2 lg:row-span-2" },
  { title: "Corporate Broadband", desc: "High-speed shared fiber for offices of any size.", span: "" },
  { title: "Managed WiFi", desc: "Enterprise wireless with guest isolation & real-time analytics.", span: "" },
  { title: "Data Connectivity", desc: "Point-to-point and MPLS links between your sites.", span: "lg:col-span-2" },
  { title: "Cloud Services", desc: "Direct, low-latency on-ramps into major cloud providers.", span: "" },
  { title: "Hosting", desc: "Colocation and managed hosting from our Indore data center.", span: "" },
  { title: "Domain Registration", desc: "Register, transfer and manage your domain portfolio.", span: "" },
];

export default function Solutions() {
  return (
    <section id="solutions" className="relative bg-primary py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16">
          <div>
            <p className="text-accent2 text-xs tracking-[0.2em] uppercase font-semibold mb-6">
              Internet Solutions
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-ink max-w-xl">
              One provider. <span className="text-gradient">Every layer of connectivity.</span>
            </h2>
          </div>
          <p className="text-muted text-sm max-w-sm">
            From a single office connection to a multi-site enterprise backbone — built,
            owned, and monitored end-to-end by RPNSPL.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-5">
          {solutions.map((s, i) => {
            const Icon = icons[s.title] || Building2;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
                className={`group relative overflow-hidden rounded-3xl glass p-7 sm:p-8 flex flex-col justify-between min-h-[220px] hover:shadow-glow transition-shadow duration-500 ${s.span}`}
              >
                <div
                  className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden
                />
                <div className="relative flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-accent/25 to-accent2/25 border border-white/10">
                  <Icon size={24} className="text-accent2" strokeWidth={1.75} />
                </div>
                <div className="relative mt-8">
                  <h3 className="font-display font-semibold text-ink text-lg mb-2">{s.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
