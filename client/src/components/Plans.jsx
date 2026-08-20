import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { useContent } from "../lib/useContent";
import { fallbackPlans } from "../lib/fallbackData";

export default function Plans() {
  const { data } = useContent("/plans", fallbackPlans);
  const plans = Array.isArray(data) && data.length ? data : fallbackPlans;

  return (
    <section id="plans" className="relative bg-secondary py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-16">
          <p className="text-accent2 text-xs tracking-[0.2em] uppercase font-semibold mb-6">
            Plans
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-ink">
            Pricing built for <span className="text-gradient">business, not browsing.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                p.featured
                  ? "md:-translate-y-4 glass shadow-glow border border-accent2/30"
                  : "glass-light"
              } hover:shadow-glow transition-shadow duration-500`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-accent to-accent2 text-primary text-[11px] font-bold px-3 py-1 tracking-wide">
                  MOST POPULAR
                </span>
              )}
              <p className="text-muted text-xs uppercase tracking-widest mb-2">{p.tagline}</p>
              <h3 className="font-display font-bold text-2xl text-ink mb-1">{p.name}</h3>
              <p className="text-accent2 text-sm font-semibold mb-6">{p.speed}</p>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="font-display font-extrabold text-4xl text-white">
                  ₹{Number(p.price).toLocaleString("en-IN")}
                </span>
                <span className="text-muted text-sm">/mo</span>
              </div>

              <ul className="space-y-3 mb-10 flex-1">
                {(p.features || []).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink/75">
                    <Check size={16} className="text-accent2 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`group inline-flex items-center justify-center gap-2 h-12 rounded-full font-semibold transition ${
                  p.featured
                    ? "bg-gradient-to-r from-accent to-accent2 text-primary hover:brightness-110"
                    : "glass-light text-ink hover:bg-white/10"
                }`}
              >
                {p.ctaLabel || "Get Connected"}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 rounded-3xl glass p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-display font-semibold text-xl text-ink mb-1">Need custom enterprise bandwidth?</h3>
            <p className="text-muted text-sm">Multi-site, multi-Gbps, and custom SLAs — talk to our enterprise team.</p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-gradient-to-r from-accent to-accent2 font-semibold text-primary hover:brightness-110 transition shrink-0"
          >
            Talk to Enterprise Sales <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
