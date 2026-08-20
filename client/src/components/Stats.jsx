import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { useContent } from "../lib/useContent";
import { fallbackEnterpriseStats } from "../lib/fallbackData";

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState("0");
  const numeric = parseFloat(value);
  const isNumeric = !isNaN(numeric);

  useEffect(() => {
    if (!inView) return;
    if (!isNumeric) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, numeric, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate(v) {
        setDisplay(numeric % 1 === 0 ? Math.round(v).toString() : v.toFixed(2));
      },
    });
    return () => controls.stop();
  }, [inView, isNumeric, numeric, value]);

  return (
    <span ref={ref} className="font-display font-extrabold text-4xl sm:text-5xl text-white">
      {display}
      <span className="text-accent2">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const { data } = useContent("/stats?section=enterprise", fallbackEnterpriseStats);
  const stats = Array.isArray(data) && data.length ? data : fallbackEnterpriseStats;

  return (
    <section className="relative bg-fiber-gradient py-28 sm:py-32 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(234,240,250,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(234,240,250,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        <p className="text-accent2 text-xs tracking-[0.2em] uppercase font-semibold mb-6 text-center">
          By The Numbers
        </p>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-ink text-center max-w-2xl mx-auto mb-16">
          Enterprise scale, <span className="text-gradient">measured every second.</span>
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="text-center border-l border-hairline first:border-l-0 lg:[&:nth-child(3n+1)]:border-l-0"
            >
              <Counter value={s.value} suffix={s.suffix} />
              <p className="text-muted text-sm mt-3">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
