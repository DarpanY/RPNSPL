import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star, PlayCircle } from "lucide-react";
import { useContent } from "../lib/useContent";
import { fallbackTestimonials } from "../lib/fallbackData";

export default function Testimonials() {
  const { data } = useContent("/testimonials", fallbackTestimonials);
  const items = Array.isArray(data) && data.length ? data : fallbackTestimonials;
  const [index, setIndex] = useState(0);
  const current = items[index];

  const next = () => setIndex((i) => (i + 1) % items.length);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);

  return (
    <section className="relative bg-secondary py-28 sm:py-36 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 text-center">
        <p className="text-accent2 text-xs tracking-[0.2em] uppercase font-semibold mb-6">
          Trusted By Enterprises
        </p>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-ink mb-16">
          What our clients <span className="text-gradient">say about the network.</span>
        </h2>

        <div className="relative glass rounded-3xl p-10 sm:p-16">
          <Quote size={40} className="text-accent2/40 mx-auto mb-8" />

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <p className="font-display text-xl sm:text-2xl text-ink leading-relaxed max-w-2xl mx-auto mb-8">
                "{current.quote}"
              </p>

              <div className="flex items-center justify-center gap-1 mb-6">
                {Array.from({ length: current.rating || 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-accent2 text-accent2" />
                ))}
              </div>

              <div className="flex items-center justify-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-accent to-accent2 flex items-center justify-center font-display font-bold text-primary text-sm">
                  {current.clientName?.[0]}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-ink text-sm">{current.clientName}</p>
                  <p className="text-muted text-xs">
                    {current.designation}{current.company ? `, ${current.company}` : ""}
                  </p>
                </div>
                {current.videoUrl && (
                  <button className="ml-2 text-accent2 hover:text-white transition-colors" aria-label="Play video testimonial">
                    <PlayCircle size={22} />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={prev}
              className="h-10 w-10 rounded-full glass-light flex items-center justify-center text-ink hover:bg-white/10 transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-accent2" : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="h-10 w-10 rounded-full glass-light flex items-center justify-center text-ink hover:bg-white/10 transition"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
