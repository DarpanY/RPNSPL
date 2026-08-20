import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useContent } from "../lib/useContent";
import { fallbackSettings, fallbackHeroStats } from "../lib/fallbackData";

export default function Hero() {
  const { data: settings } = useContent("/settings", fallbackSettings);
  const { data: stats } = useContent("/stats?section=hero", fallbackHeroStats);
  const hero = settings.hero || fallbackSettings.hero;
  const heroStats = Array.isArray(stats) && stats.length ? stats.slice(0, 4) : fallbackHeroStats;

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-grid-glow pt-40 pb-24">
      {/* ambient grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(234,240,250,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(234,240,250,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left: editorial headline */}
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-accent2 text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold mb-6"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-[13vw] leading-[0.95] sm:text-[64px] lg:text-[76px] tracking-tightest2 text-ink"
          >
            {hero.headline.split(" ").map((w, i) => (
              <span key={i} className={i === hero.headline.split(" ").length - 1 ? "text-gradient" : ""}>
                {w}{" "}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-7 text-base sm:text-lg text-muted max-w-lg leading-relaxed"
          >
            {hero.subheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-6 h-12 font-semibold text-primary shadow-glow hover:brightness-110 transition"
            >
              {hero.primaryCtaLabel}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#plans"
              className="inline-flex items-center gap-2 rounded-full glass-light px-6 h-12 font-semibold text-ink hover:bg-white/10 transition"
            >
              {hero.secondaryCtaLabel}
            </a>
          </motion.div>

          {/* Trusted logos */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 pt-8 border-t border-hairline"
          >
            <p className="text-xs uppercase tracking-widest text-muted mb-5">
              Trusted by enterprises across Indore
            </p>
            <div className="flex flex-wrap gap-x-10 gap-y-4">
              {(settings.trustedLogos?.length ? settings.trustedLogos : fallbackSettings.trustedLogos).map(
                (logo) => (
                  <span key={logo.name} className="text-ink/40 font-display font-bold text-sm tracking-wide">
                    {logo.name}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>

        {/* Right: cinematic fiber render + floating stats */}
        <div className="lg:col-span-6 relative h-[420px] sm:h-[560px] lg:h-[640px]">
          <FiberScene />

          <div className="absolute inset-0 grid grid-cols-2 gap-4 content-end pb-4 sm:pb-8">
            {heroStats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.12 }}
                className="glass rounded-2xl px-5 py-4 shadow-glass"
              >
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {s.value}
                  <span className="text-accent2">{s.suffix}</span>
                </p>
                <p className="text-xs text-muted mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 inset-x-0 flex justify-center"
      >
        <a href="#why" className="flex flex-col items-center gap-2 text-muted hover:text-white transition-colors">
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <ChevronDown size={16} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}

// Cinematic SVG fiber optic cable weaving through a stylized skyline
function FiberScene() {
  return (
    <div className="absolute inset-0 rounded-3xl overflow-hidden glass">
      <svg viewBox="0 0 700 640" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B1220" />
            <stop offset="100%" stopColor="#101828" />
          </linearGradient>
          <linearGradient id="fiberGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <radialGradient id="glowSpot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="700" height="640" fill="url(#skyGrad)" />
        <circle cx="560" cy="120" r="160" fill="url(#glowSpot)" />

        {/* skyline silhouettes */}
        {[
          [40, 420, 60, 220],
          [110, 380, 50, 260],
          [175, 440, 45, 200],
          [235, 340, 70, 300],
          [320, 400, 55, 240],
          [390, 360, 65, 280],
          [470, 430, 50, 210],
          [535, 300, 80, 340],
          [630, 400, 45, 240],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} fill="#0E1626" stroke="rgba(234,240,250,0.06)" />
        ))}

        {/* window lights */}
        {Array.from({ length: 60 }).map((_, i) => (
          <rect
            key={i}
            x={40 + (i * 37) % 640}
            y={310 + ((i * 53) % 300)}
            width="4"
            height="6"
            fill={i % 5 === 0 ? "#22D3EE" : "#2563EB"}
            opacity={0.35 + (i % 4) * 0.15}
          />
        ))}

        {/* flowing fiber optic cable */}
        <path
          d="M -20 560 C 120 500, 180 610, 300 540 S 460 460, 560 500 S 680 440, 740 470"
          fill="none"
          stroke="url(#fiberGrad)"
          strokeWidth="3"
          className="fiber-line"
          opacity="0.9"
        />
        <path
          d="M -20 580 C 140 540, 200 630, 320 570 S 480 500, 580 540 S 700 480, 760 510"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.5"
          className="fiber-line"
          opacity="0.35"
        />

        {/* floating particles */}
        {Array.from({ length: 18 }).map((_, i) => (
          <circle
            key={i}
            cx={30 + ((i * 41) % 640)}
            cy={80 + ((i * 67) % 500)}
            r={i % 3 === 0 ? 2.4 : 1.4}
            fill="#22D3EE"
            className="glow-pulse"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
