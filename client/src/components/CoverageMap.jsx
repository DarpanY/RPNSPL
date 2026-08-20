import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useContent } from "../lib/useContent";
import { fallbackCoverage } from "../lib/fallbackData";

const statusStyles = {
  live: "bg-emerald-400/15 text-emerald-300",
  expanding: "bg-amber-400/15 text-amber-300",
  planned: "bg-white/10 text-muted",
};

// Simplified projection: map lat/lng within an MP bounding box to SVG coords
function project(lat, lng) {
  const minLat = 21.5, maxLat = 24.5, minLng = 74.5, maxLng = 79;
  const x = ((lng - minLng) / (maxLng - minLng)) * 600 + 40;
  const y = (1 - (lat - minLat) / (maxLat - minLat)) * 420 + 30;
  return [x, y];
}

export default function CoverageMap() {
  const { data: areas } = useContent("/coverage", fallbackCoverage);
  const list = Array.isArray(areas) && areas.length ? areas : fallbackCoverage;
  const sorted = [...list].sort((a, b) => (b.isHub ? 1 : 0) - (a.isHub ? 1 : 0) || b.coveragePercent - a.coveragePercent);

  return (
    <section id="coverage" className="relative bg-secondary py-28 sm:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          {/* Left: heading + coverage list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="text-accent2 text-xs tracking-[0.2em] uppercase font-semibold mb-6">
              Coverage
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-ink mb-6">
              Fiber that already reaches{" "}
              <span className="text-gradient">where you work.</span>
            </h2>
            <p className="text-muted text-base leading-relaxed max-w-md mb-10">
              Live in Indore, expanding fast across Madhya Pradesh — every route
              backed by our own fiber, not a reseller's.
            </p>

            <div className="space-y-3">
              {sorted.map((a, i) => (
                <motion.div
                  key={a.city}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-center justify-between gap-4 glass-light rounded-2xl px-5 py-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MapPin size={16} className={a.isHub ? "text-accent2" : "text-muted"} />
                    <div className="min-w-0">
                      <p className="text-ink text-sm font-medium truncate">
                        {a.city}{a.isHub && <span className="text-accent2 text-xs ml-2">HQ</span>}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-ink/70 text-xs w-9 text-right">{a.coveragePercent}%</span>
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full capitalize ${statusStyles[a.status] || statusStyles.planned}`}>
                      {a.status || "planned"}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 glass rounded-3xl p-6 sm:p-8"
          >
            <svg viewBox="0 0 680 480" className="w-full h-auto">
              <rect width="680" height="480" fill="transparent" />
              {/* stylized MP boundary */}
              <path
                d="M60 90 L280 40 L560 80 L640 200 L580 340 L400 430 L180 420 L70 320 L40 180 Z"
                fill="rgba(37,99,235,0.06)"
                stroke="rgba(34,211,238,0.35)"
                strokeWidth="1.5"
              />

              {/* connection lines from hub */}
              {(() => {
                const hub = list.find((a) => a.isHub) || list[0];
                const [hx, hy] = project(hub.lat, hub.lng);
                return list
                  .filter((a) => a !== hub)
                  .map((a, i) => {
                    const [x, y] = project(a.lat, a.lng);
                    return (
                      <line
                        key={i}
                        x1={hx} y1={hy} x2={x} y2={y}
                        stroke="#2563EB" strokeWidth="1.2" strokeOpacity=".4"
                        className="fiber-line"
                      />
                    );
                  });
              })()}

              {/* nodes */}
              {list.map((a) => {
                const [x, y] = project(a.lat, a.lng);
                return (
                  <g key={a.city}>
                    <circle cx={x} cy={y} r={a.isHub ? 22 : 14} fill="rgba(34,211,238,0.12)" className="glow-pulse" />
                    <circle cx={x} cy={y} r={a.isHub ? 7 : 4.5} fill={a.isHub ? "#22D3EE" : "#2563EB"} />
                    <text
                      x={x} y={y - (a.isHub ? 30 : 20)}
                      textAnchor="middle" fill="#EAF0FA" fontSize={a.isHub ? 14 : 11}
                      fontFamily="Manrope" fontWeight={a.isHub ? 700 : 500}
                    >
                      {a.city}
                    </text>
                    <text
                      x={x} y={y - (a.isHub ? 16 : 8)}
                      textAnchor="middle" fill="#8592AB" fontSize="9"
                    >
                      {a.coveragePercent}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
