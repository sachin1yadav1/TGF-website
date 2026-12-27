import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND } from '../data/siteContent';

interface NavbarProps {
  onOpenContact: (defaultService?: string) => void;
  onNavigate: (selector: string) => void;
}

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Global', href: '#global' },
  { label: 'Clients', href: '#clients' },
  { label: 'Team', href: '#team' },
];

export function Navbar({ onOpenContact, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-200 ${
          scrolled || open
            ? 'border-b border-white/10 bg-[#0A0A0B]/95 py-3.5 backdrop-blur-xl'
            : 'bg-[#0A0A0B]/55 py-5 backdrop-blur-sm sm:bg-transparent sm:py-6 sm:backdrop-blur-none'
        }`}
      >
        <motion.div
          style={{ scaleX }}
          className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#E85D04]"
        />

        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Crisp Logo */}
          <button
            type="button"
            onClick={() => go('#hero')}
            className="flex items-center gap-3 text-left transition-opacity hover:opacity-85"
            aria-label="The Ganges Factor home"
          >
            <img
              src={BRAND.logo}
              alt="The Ganges Factor"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </button>

          {/* Minimal Editorial Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => go(item.href)}
                className="group relative text-[13px] font-medium tracking-[0.02em] text-[#F5F2EC]/75 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#E85D04] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right Action */}
          <div className="hidden items-center gap-5 md:flex">
            <a
              href={BRAND.phones[0].href}
              className="text-[12px] font-medium tracking-[0.04em] text-[#F5F2EC]/60 transition-colors hover:text-white"
            >
              {BRAND.phones[0].label}
            </a>
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="group inline-flex items-center gap-2 rounded-full bg-[#F5F2EC] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0B] transition-all duration-300 hover:bg-[#E85D04] hover:text-white"
            >
              <span>Let’s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Curtain */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-[#0A0A0B] px-6 pb-10 pt-28 md:hidden"
          >
            <div className="divide-y divide-white/10">
              {LINKS.map((item, i) => (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => go(item.href)}
                  className="flex w-full items-center justify-between py-5 text-left font-serif text-4xl text-[#F5F2EC] transition-colors hover:text-[#E85D04]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-white/35" />
                </motion.button>
              ))}
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenContact();
                }}
                className="w-full rounded-full bg-[#E85D04] py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white"
              >
                Start a Conversation
              </button>
              <p className="text-center text-xs text-white/50">
                {BRAND.phones[0].label} · {BRAND.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
