import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Landmark, Cpu, Stethoscope, GraduationCap, Building, Factory, Banknote, Briefcase,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { useContent } from "../lib/useContent";
import { fallbackIndustries } from "../lib/fallbackData";

const icons = {
  Government: Landmark,
  IT: Cpu,
  "Information Technology": Cpu,
  Hospitals: Stethoscope,
  Education: GraduationCap,
  "Real Estate": Building,
  Manufacturing: Factory,
  Banking: Banknote,
  "Banking & Finance": Banknote,
  Corporate: Briefcase,
};

export default function Industries() {
  const { data } = useContent("/industries", fallbackIndustries);
  const industries = Array.isArray(data) && data.length ? data : fallbackIndustries;
  const scrollerRef = useRef(null);

  const scroll = (dir) => {
    scrollerRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="industries" className="relative bg-primary py-28 sm:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-end justify-between mb-14 gap-6">
          <div>
            <p className="text-accent2 text-xs tracking-[0.2em] uppercase font-semibold mb-6">
              Industries Served
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-ink max-w-xl">
              Built for sectors that <span className="text-gradient">can't afford downtime.</span>
            </h2>
          </div>
          <div className="hidden sm:flex gap-2 shrink-0">
            <button
              onClick={() => scroll(-1)}
              className="h-10 w-10 rounded-full glass-light flex items-center justify-center text-ink hover:bg-white/10 transition"
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll(1)}
              className="h-10 w-10 rounded-full glass-light flex items-center justify-center text-ink hover:bg-white/10 transition"
              aria-label="Scroll right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-5 overflow-x-auto pb-4 px-6 sm:px-8 max-w-7xl mx-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {industries.map((ind, i) => {
          const Icon = icons[ind.name] || Briefcase;
          return (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group relative shrink-0 w-[280px] sm:w-[320px] aspect-[3/4] rounded-3xl overflow-hidden glass"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent2/10" />
              <div className="absolute -right-8 -bottom-8 h-40 w-40 rounded-full bg-accent2/10 blur-3xl group-hover:bg-accent2/20 transition-colors duration-500" />
              <div className="relative h-full flex flex-col justify-between p-7">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-accent/25 to-accent2/25 border border-white/10 flex items-center justify-center">
                  <Icon size={24} className="text-accent2" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl text-ink mb-2">{ind.name}</h3>
                  <p className="text-muted text-sm leading-relaxed">{ind.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
