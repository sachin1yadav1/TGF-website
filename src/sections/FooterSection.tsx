import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { BRAND } from '../data/siteContent';

interface FooterSectionProps {
  onOpenContact: () => void;
  onNavigate: (selector: string) => void;
}

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Disciplines', href: '#services' },
  { label: 'Selected Work', href: '#work' },
  { label: 'Global Projects', href: '#global' },
  { label: 'Clients', href: '#clients' },
  { label: 'Leadership', href: '#team' },
];

export function FooterSection({ onOpenContact, onNavigate }: FooterSectionProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer
      id="contact"
      className="relative z-40 rounded-t-[2.5rem] bg-[#0A0A0B] pt-24 text-[#F5F2EC] sm:rounded-t-[3.5rem] sm:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 pb-12 sm:px-10 lg:px-14">
        {/* Monumental Editorial CTA */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/12 pb-20 lg:flex-row lg:items-end">
          <div className="max-w-4xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E85D04]">
              Start Your Next Chapter
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.8rem,6.5vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em]">
              Let’s build something{' '}
              <em className="font-serif font-normal italic text-[#E85D04]">
                extraordinary.
              </em>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#E85D04] px-8 py-5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[#ff6d12]"
          >
            <span>Send a Brief</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Clean 3-Column Footer Grid */}
        <div className="grid gap-12 border-b border-white/12 py-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src={BRAND.logo}
              alt="The Ganges Factor"
              className="h-10 w-auto object-contain"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#F5F2EC]/55">
              {BRAND.tagline}. 100+ years of combined experience, 500+ brands handled, 5,000+ projects delivered in 14+ countries.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              {BRAND.phones.map((ph) => (
                <a
                  key={ph.href}
                  href={ph.href}
                  className="flex items-center gap-2.5 text-[#F5F2EC]/75 transition-colors hover:text-[#E85D04]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E85D04]" />
                  {ph.label}
                </a>
              ))}
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2.5 text-[#F5F2EC]/75 transition-colors hover:text-[#E85D04]"
              >
                <Mail className="h-3.5 w-3.5 text-[#E85D04]" />
                {BRAND.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5F2EC]/45">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.href)}
                    className="text-sm text-[#F5F2EC]/78 transition-colors hover:text-[#E85D04]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5F2EC]/45">
              Newsletter
            </h4>
            <p className="mt-4 max-w-md text-sm text-[#F5F2EC]/65">
              Get the latest news, case studies & campaign dispatches from The Ganges Factor.
            </p>
            <form onSubmit={handleSubscribe} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#E85D04]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F2EC] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0B] transition-colors hover:bg-[#E85D04] hover:text-white"
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em] text-[#F5F2EC]/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Delhi · Bhopal · Kolkata · Mumbai · Bengaluru · Chennai</p>
        </div>
      </div>
    </footer>
  );
}
