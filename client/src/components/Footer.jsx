import { useState } from "react";
import { ArrowRight, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import { useContent } from "../lib/useContent";
import { fallbackSettings } from "../lib/fallbackData";

const socialIcons = { LinkedIn: Linkedin, Twitter, Facebook, Instagram };

export default function Footer() {
  const { data: settings } = useContent("/settings", fallbackSettings);
  const footer = settings.footer || fallbackSettings.footer;
  const company = settings.company || fallbackSettings.company;
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative bg-primary border-t border-hairline pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <a href="/" className="inline-flex items-center mb-6">
              <img src="/logo.png" alt="RPNSPL" className="h-32 w-auto rounded-lg px-2.5 py-1.5" />
            </a>
            <p className="text-muted text-sm max-w-sm leading-relaxed mb-8">
              {company.legalName} — enterprise fiber connectivity for Indore, founded {company.foundedYear}.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-widest text-muted mb-5">Quick Links</p>
            <ul className="space-y-3">
              {(footer.quickLinks || []).map((l) => (
                <li key={l.label}>
                  <a href={l.url} className="text-sm text-ink/75 hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs uppercase tracking-widest text-muted mb-5">Social</p>
            <div className="flex gap-3">
              {(footer.socialLinks || []).map((s) => {
                const Icon = socialIcons[s.platform] || Linkedin;
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="h-10 w-10 rounded-full glass-light flex items-center justify-center text-ink/70 hover:text-white hover:bg-white/10 transition"
                    aria-label={s.platform}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs uppercase tracking-widest text-muted mb-5">Reach Us</p>
            <p className="text-sm text-ink/75 mb-2">{company.phone}</p>
            <p className="text-sm text-ink/75">{company.email}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-hairline text-xs text-muted">
          <p>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
