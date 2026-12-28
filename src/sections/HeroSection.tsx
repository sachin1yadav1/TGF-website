import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, Play } from 'lucide-react';
import { BRAND, HERO_STATS } from '../data/siteContent';
import { AnimatedCounter, EASE_OUT_EXPO } from '../components/MotionPrimitives';

interface HeroSectionProps {
  onOpenContact: () => void;
  onNavigate: (selector: string) => void;
}

const HERO_PLATES = [
  {
    src: 'https://cdn1.crazyhost.in/tgf/images/intl-arab-health-1.jpg',
    caption: 'Arab Health 2025 — India Pavilion, Dubai',
  },
  {
    src: 'https://cdn1.crazyhost.in/tgf/images/event-1.jpg',
    caption: 'Full-Scale Brand Stage Production, India',
  },
  {
    src: 'https://cdn1.crazyhost.in/tgf/images/intl-lexus.jpg',
    caption: 'Lexus Experiential Showcase, Dubai',
  },
  {
    src: 'https://cdn1.crazyhost.in/tgf/images/retail-detail-1.jpg',
    caption: 'Turnkey Retail Architecture & Spatial Design',
  },
];

export function HeroSection({ onOpenContact, onNavigate }: HeroSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [plateIdx, setPlateIdx] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Receding layer effect as the warm-ivory Mission sheet glides up over Hero
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.91]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.28]);
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageParallax = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPlateIdx((p) => (p + 1) % HERO_PLATES.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div id="hero" ref={wrapperRef} className="relative min-h-[100svh] bg-[#0A0A0B] lg:h-[112vh]">
      {/* Sticky full-viewport frame that recedes softly into depth on desktop only */}
      <motion.section
        style={
          isDesktop
            ? { scale: heroScale, opacity: heroOpacity, y: heroY, willChange: 'transform, opacity' }
            : undefined
        }
        className="relative flex min-h-[100svh] origin-top flex-col justify-between overflow-hidden bg-[#0A0A0B] pt-24 text-[#F5F2EC] sm:pt-28 lg:sticky lg:top-0 lg:h-screen"
      >
        {/* Subtle atmospheric architectural photography background */}
        <motion.div
          style={isDesktop ? { y: imageParallax, willChange: 'transform' } : undefined}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={HERO_PLATES[plateIdx].src}
              src={HERO_PLATES[plateIdx].src}
              alt={HERO_PLATES[plateIdx].caption}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 0.34, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/90 via-[#0A0A0B]/58 to-[#0A0A0B]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/92 via-[#0A0A0B]/48 to-transparent" />
        </motion.div>

        {/* Main Editorial Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 sm:px-10 lg:px-14">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {/* Minimal eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F5F2EC]/65"
              >
                <span className="h-px w-10 bg-[#E85D04]" />
                <span>{BRAND.name} · {BRAND.tagline}</span>
              </motion.div>

              {/* High-fashion editorial serif + grotesk display headline */}
              <h1 className="mt-6 font-display text-[clamp(2.35rem,7vw,6.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#F5F2EC] sm:mt-7 sm:leading-[0.95]">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.9, delay: 0.08, ease: EASE_OUT_EXPO }}
                    className="block"
                  >
                    We shape brands
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.9, delay: 0.18, ease: EASE_OUT_EXPO }}
                    className="block"
                  >
                    into{' '}
                    <em className="font-serif font-normal italic tracking-[-0.01em] text-[#E85D04]">
                      unforgettable
                    </em>
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.9, delay: 0.28, ease: EASE_OUT_EXPO }}
                    className="block"
                  >
                    human experiences.
                  </motion.span>
                </span>
              </h1>
            </div>

            {/* Right Quiet Statement & Dual Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: EASE_OUT_EXPO }}
              className="lg:col-span-4 lg:pb-3"
            >
              <p className="text-[15px] leading-[1.68] text-[#F5F2EC]/74 sm:text-base">
                {BRAND.missionQuote}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#E85D04] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-[#ff6d12]"
                >
                  <span>Start a Brief</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('#work')}
                  className="group inline-flex items-center gap-2.5 border-b border-white/30 pb-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F5F2EC] transition-colors hover:border-[#E85D04] hover:text-[#E85D04]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Selected Work</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Architectural Ledger Strip */}
        <div className="relative z-10 border-t border-white/10">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-10 lg:px-14">
            <div className="grid flex-1 grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-5">
              {HERO_STATS.map((stat, idx) => (
                <div key={stat.label} className={`flex items-baseline gap-2 ${idx === 4 ? 'col-span-2 sm:col-span-1' : ''}`}>
                  <span className="font-display text-lg font-bold tracking-tight text-[#F5F2EC] sm:text-2xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#F5F2EC]/55">
                    {stat.label.split(' ').slice(0, 2).join(' ')}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('#about')}
              className="hidden shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F2EC]/55 transition-colors hover:text-[#E85D04] lg:inline-flex"
            >
              <span>Scroll to Explore</span>
              <span className="inline-block h-5 w-px bg-current" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
