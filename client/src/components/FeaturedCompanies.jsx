import { motion } from "framer-motion";
import { useContent } from "../lib/useContent";
import { fallbackSettings } from "../lib/fallbackData";

export default function FeaturedCompanies() {
  const { data: settings } = useContent("/settings", fallbackSettings);
  const companies = settings.trustedLogos?.length ? settings.trustedLogos : fallbackSettings.trustedLogos;

  return (
    <section className="relative bg-primary py-28 sm:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-16">
          <p className="text-accent2 text-xs tracking-[0.2em] uppercase font-semibold mb-6">
            Featured Clients
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-ink">
            The enterprises <span className="text-gradient">running on RPNSPL fiber.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {companies.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group relative flex flex-col items-center justify-center gap-5 rounded-3xl glass p-8 sm:p-10 aspect-[4/3] hover:shadow-glow transition-shadow duration-500"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent2/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative h-16 w-16 sm:h-20 sm:w-20 flex items-center justify-center">
                {c.logoUrl ? (
                  <img
                    src={c.logoUrl}
                    alt={c.name}
                    className="max-h-full max-w-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                ) : (
                  <span className="h-full w-full rounded-2xl bg-gradient-to-br from-accent/25 to-accent2/25 border border-white/10 flex items-center justify-center font-display font-extrabold text-2xl text-accent2">
                    {c.name?.[0]}
                  </span>
                )}
              </div>

              <p className="relative font-display font-semibold text-ink text-sm text-center leading-snug">
                {c.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
