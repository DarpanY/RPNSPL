import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 sm:px-6 pt-4">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`w-full max-w-7xl rounded-[40px] glass transition-shadow duration-500 ${
          scrolled ? "shadow-glass" : ""
        }`}
      >
        <div className="flex items-center justify-between px-5 sm:px-7 h-23">
          {/* Logo */}
          <a href="/" className="flex items-center shrink-0">
  <img
    src="/logo.png"
    alt="RPNSPL"
    className="h-32 w-auto -my-6 object-contain"
  />
</a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8 text-sm text-ink/80">
            <a href="#why" className="hover:text-white transition-colors">Why RPNSPL</a>
            <a href="#plans" className="hover:text-white transition-colors">Plans</a>
            <a href="#coverage" className="hover:text-white transition-colors">Coverage</a>
            <a href="#industries" className="hover:text-white transition-colors">Industries</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center rounded-full bg-gradient-to-r from-accent to-accent2 px-5 h-9 text-sm font-semibold text-primary shadow-glow hover:brightness-110 transition"
            >
              Get Connected
            </a>
            <button
              className="lg:hidden h-9 w-9 flex items-center justify-center text-ink"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-hairline px-6"
            >
              <div className="py-5 flex flex-col gap-4 text-sm text-ink/80">
                <a href="#why">Why RPNSPL</a>
                <a href="#plans">Plans</a>
                <a href="#coverage">Coverage</a>
                <a href="#industries">Industries</a>
                <a href="#contact">Contact</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
