import { motion } from "framer-motion";
import { Cable, ShieldCheck, Gauge, HeadphonesIcon } from "lucide-react";

const timeline = [
  { year: "2008", label: "Founded in Indore with a single fiber ring." },
  { year: "2013", label: "Crossed 1,000 enterprise connections." },
  { year: "2018", label: "Launched 24×7 Network Operations Center." },
  { year: "2023", label: "STM4+ backbone with full wireless redundancy." },
  { year: "Today", label: "85% city fiber coverage, 5,000+ clients." },
];

const features = [
  { icon: Cable, title: "Owned Fiber Backbone", desc: "No third-party dependency — we lay, own and monitor every strand." },
  { icon: ShieldCheck, title: "99.99% Uptime SLA", desc: "Backed by redundant wireless failover across every core route." },
  { icon: Gauge, title: "Symmetric Bandwidth", desc: "Upload speeds that match download — built for business workloads." },
  { icon: HeadphonesIcon, title: "24×7 NOC Support", desc: "A dedicated operations team watching the network, always." },
];

export default function WhyRPNSPL() {
  return (
    <section id="why" className="relative bg-primary py-28 sm:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left: huge editorial heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="text-accent2 text-xs tracking-[0.2em] uppercase font-semibold mb-6">
              Why RPNSPL
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[52px] leading-[1.05] tracking-tight text-ink">
              Fifteen years of building{" "}
              <span className="text-gradient">the network Indore runs on.</span>
            </h2>
            <p className="mt-6 text-muted text-base leading-relaxed max-w-md">
              We didn't lease someone else's infrastructure and resell it. Every kilometre
              of fiber, every tower, every NOC seat is ours — which means when something
              needs fixing, it happens in minutes, not tickets.
            </p>

            {/* Timeline */}
            <div className="mt-14 space-y-0">
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-start gap-5 py-4 border-t border-hairline first:border-t-0"
                >
                  <span className="font-display font-bold text-accent2 text-sm w-14 shrink-0 pt-0.5">
                    {t.year}
                  </span>
                  <span className="text-ink/75 text-sm leading-relaxed">{t.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: network architecture illustration + feature grid */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass rounded-3xl aspect-[16/10] overflow-hidden relative"
            >
              <NetworkArchitectureIllustration />
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass-light rounded-2xl p-6 hover:bg-white/[0.06] transition-colors"
                >
                  <f.icon size={22} className="text-accent2 mb-4" strokeWidth={1.75} />
                  <h3 className="font-display font-semibold text-ink text-base mb-2">{f.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NetworkArchitectureIllustration() {
  const nodes = [
    [90, 90], [340, 60], [590, 100], [130, 220], [400, 220], [610, 240],
    [70, 330], [340, 340], [580, 320],
  ];
  const edges = [
    [0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [3, 6], [4, 7], [5, 8], [6, 7], [7, 8],
  ];
  return (
    <svg viewBox="0 0 680 420" className="w-full h-full">
      <rect width="680" height="420" fill="#0E1626" />
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="#2563EB" strokeOpacity="0.35" strokeWidth="1.5"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="14" fill="#101828" stroke="#22D3EE" strokeOpacity="0.5" />
          <circle cx={x} cy={y} r="4" fill="#22D3EE" className="glow-pulse" style={{ animationDelay: `${i * 0.25}s` }} />
        </g>
      ))}
      <text x="24" y="30" fill="#8592AB" fontSize="11" letterSpacing="2" fontFamily="Inter">
        NETWORK ARCHITECTURE — CORE MESH TOPOLOGY
      </text>
    </svg>
  );
}
