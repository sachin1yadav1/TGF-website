import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { SERVICE_STACK, type ServiceStackItem } from '../data/serviceStackData';
import type { MediaItem } from '../data/siteContent';

interface ServicesStackSectionProps {
  onOpenLightbox: (items: MediaItem[], index: number) => void;
  onOpenContact: (serviceName: string) => void;
}

const TOTAL = SERVICE_STACK.length;

function getThemeStyles(theme: ServiceStackItem['theme']) {
  switch (theme) {
    case 'ivory':
      return {
        card: 'bg-[#F5F2EC] text-[#0A0A0B] border-[#0A0A0B]/12',
        muted: 'text-[#0A0A0B]/65',
        eyebrow: 'text-[#E85D04]',
        divider: 'border-[#0A0A0B]/12',
        chip: 'text-[#0A0A0B]/82',
        primaryBtn: 'bg-[#0A0A0B] text-[#F5F2EC] hover:bg-[#E85D04]',
        secondaryBtn: 'border-[#0A0A0B]/20 text-[#0A0A0B] hover:border-[#E85D04] hover:text-[#E85D04]',
        metric: 'text-[#0A0A0B]',
      };
    case 'charcoal':
      return {
        card: 'bg-[#171615] text-[#F5F2EC] border-white/10',
        muted: 'text-[#F5F2EC]/68',
        eyebrow: 'text-[#E85D04]',
        divider: 'border-white/12',
        chip: 'text-[#F5F2EC]/84',
        primaryBtn: 'bg-[#F5F2EC] text-[#0A0A0B] hover:bg-[#E85D04] hover:text-white',
        secondaryBtn: 'border-white/20 text-[#F5F2EC] hover:border-[#E85D04] hover:text-[#E85D04]',
        metric: 'text-[#F5F2EC]',
      };
    default:
      return {
        card: 'bg-[#0E0E10] text-[#F5F2EC] border-white/12',
        muted: 'text-[#F5F2EC]/68',
        eyebrow: 'text-[#E85D04]',
        divider: 'border-white/12',
        chip: 'text-[#F5F2EC]/84',
        primaryBtn: 'bg-[#E85D04] text-white hover:bg-[#ff6f15]',
        secondaryBtn: 'border-white/20 text-[#F5F2EC] hover:border-[#E85D04] hover:text-[#E85D04]',
        metric: 'text-[#F5F2EC]',
      };
  }
}

interface StackedLayerCardProps {
  service: ServiceStackItem;
  idx: number;
  scrollProgress: MotionValue<number>;
  isInteractive: boolean;
  onOpenLightbox: (items: MediaItem[], index: number) => void;
  onOpenContact: (serviceName: string) => void;
}

// Desktop GPU-accelerated sticky merging layer
function DesktopStackedLayerCard({
  service,
  idx,
  scrollProgress,
  isInteractive,
  onOpenLightbox,
  onOpenContact,
}: StackedLayerCardProps) {
  const styles = getThemeStyles(service.theme);

  const step = 1 / TOTAL;
  const enterStart = Math.max(0, (idx - 0.85) * step);
  const enterEnd = idx * step;
  const exitStart = (idx + 0.15) * step;
  const exitEnd = Math.min(1, (idx + 1.0) * step);

  const y = useTransform(
    scrollProgress,
    idx === 0 ? [0, 1] : [enterStart, enterEnd, 1],
    idx === 0 ? ['0%', '0%'] : ['108%', '0%', '0%']
  );

  const scale = useTransform(
    scrollProgress,
    idx === TOTAL - 1 ? [0, 1] : [exitStart, exitEnd],
    idx === TOTAL - 1 ? [1, 1] : [1, 0.9]
  );

  const opacity = useTransform(
    scrollProgress,
    idx === TOTAL - 1 ? [0, 1] : [exitStart, Math.min(1, (idx + 0.88) * step)],
    idx === TOTAL - 1 ? [1, 1] : [1, 0]
  );

  const imgScale = useTransform(
    scrollProgress,
    idx === 0 ? [0, exitEnd] : [enterStart, enterEnd, exitEnd],
    idx === 0 ? [1.0, 1.07] : [1.12, 1.0, 1.07]
  );

  return (
    <motion.div
      style={{
        y,
        scale,
        opacity,
        zIndex: idx + 1,
        willChange: 'transform, opacity',
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
      className="absolute inset-0 flex items-center justify-center px-8 pb-14 pt-24 xl:px-14"
    >
      <article
        className={`relative grid h-full max-h-[650px] w-full max-w-[1360px] origin-top grid-cols-12 overflow-hidden rounded-[2rem] border shadow-[0_-14px_48px_rgba(0,0,0,0.45)] ${styles.card}`}
      >
        {/* Left Content Column */}
        <div className="col-span-6 flex flex-col justify-between p-10 xl:p-12">
          <div className={`flex items-center justify-between border-b pb-4 ${styles.divider}`}>
            <span className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${styles.eyebrow}`}>
              {service.index} / {String(TOTAL).padStart(2, '0')} — {service.eyebrow}
            </span>
            {service.highlightMetric && (
              <span className={`text-right ${styles.metric}`}>
                <strong className="font-display text-lg font-bold tracking-tight">
                  {service.highlightMetric}
                </strong>
                <span className={`ml-1.5 text-[10px] uppercase tracking-wider ${styles.muted}`}>
                  {service.highlightLabel}
                </span>
              </span>
            )}
          </div>

          <div className="my-7">
            <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-bold leading-[1.03] tracking-[-0.03em]">
              {service.title}{' '}
              <em className="font-serif font-normal italic text-[#E85D04]">
                {service.italicWord}
              </em>
            </h3>
            <p className={`mt-4 max-w-xl text-[15.5px] leading-[1.68] ${styles.muted}`}>
              {service.description}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2">
              {service.capabilities.slice(0, 6).map((cap) => (
                <div
                  key={cap}
                  className={`flex items-center gap-2.5 border-b py-1.5 text-[12.5px] font-medium ${styles.divider} ${styles.chip}`}
                >
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[#E85D04]" />
                  <span className="truncate">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenContact(service.inquiryLabel)}
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${styles.primaryBtn}`}
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onOpenLightbox(service.gallery, 0)}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${styles.secondaryBtn}`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>View Gallery ({service.gallery.length})</span>
            </button>
          </div>
        </div>

        {/* Right Full-Bleed Architectural Photograph */}
        <button
          type="button"
          onClick={() => onOpenLightbox(service.gallery, 0)}
          aria-label={`Open ${service.title} ${service.italicWord} gallery`}
          className="group relative col-span-6 overflow-hidden bg-[#141416]"
        >
          <motion.img
            style={{ scale: imgScale, willChange: 'transform' }}
            src={service.image}
            alt={`${service.title} ${service.italicWord}`}
            decoding="async"
            loading={idx < 2 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
          <span className="absolute bottom-6 right-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            <Maximize2 className="h-3 w-3" />
            Inspect Work
          </span>
        </button>
      </article>
    </motion.div>
  );
}

// Mobile & Tablet — Pure CSS-native sticky stacking cards:
// ZERO JS scroll loop, ZERO nested scroll traps, ZERO stutter, FULL aspect-[4/3] uncropped photos!
function MobileStickyCard({
  service,
  idx,
  onOpenLightbox,
  onOpenContact,
}: {
  service: ServiceStackItem;
  idx: number;
  onOpenLightbox: (items: MediaItem[], index: number) => void;
  onOpenContact: (serviceName: string) => void;
}) {
  const styles = getThemeStyles(service.theme);
  // Consistent clean sticky anchor right below fixed mobile header (prevents cumulative height squeeze!)
  const stickyTop = '4.75rem';

  return (
    <div
      className="sticky"
      style={{ top: stickyTop, zIndex: idx + 1 }}
    >
      <article
        className={`overflow-hidden rounded-[1.5rem] border shadow-[0_-8px_24px_rgba(0,0,0,0.3)] ${styles.card}`}
      >
        {/* Clean aspect-[16/10] image — uncropped full frame while fitting entire card + buttons on 390×844 phones */}
        <button
          type="button"
          onClick={() => onOpenLightbox(service.gallery, 0)}
          aria-label={`Open ${service.title} ${service.italicWord} gallery`}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-[#141416] sm:aspect-[16/9]"
        >
          <img
            src={service.image}
            alt={`${service.title} ${service.italicWord}`}
            decoding="async"
            loading={idx < 2 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover object-center"
          />
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
            <Maximize2 className="h-3 w-3" />
            {service.gallery.length} Photos
          </span>
        </button>

        {/* Compact naturally flowing card body — 100% visible & tappable inside 1 phone viewport */}
        <div className="p-4 sm:p-7">
          <div className={`flex items-center justify-between gap-2 border-b pb-2.5 ${styles.divider}`}>
            <span className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${styles.eyebrow}`}>
              {service.index} / {String(TOTAL).padStart(2, '0')} — {service.eyebrow}
            </span>
            {service.highlightMetric && (
              <span className={`shrink-0 font-display text-sm font-bold ${styles.metric}`}>
                {service.highlightMetric}
              </span>
            )}
          </div>

          <h3 className="mt-3 font-display text-[1.45rem] font-bold leading-[1.08] tracking-[-0.025em] sm:text-3xl">
            {service.title}{' '}
            <em className="font-serif font-normal italic text-[#E85D04]">
              {service.italicWord}
            </em>
          </h3>

          <p className={`mt-2 text-[12.5px] leading-[1.55] sm:text-[15px] sm:leading-[1.62] ${styles.muted}`}>
            {service.description}
          </p>

          <ul className="mt-3 grid grid-cols-1 gap-y-1 sm:mt-4 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-1.5">
            {service.capabilities.slice(0, 6).map((cap, ci) => (
              <li
                key={cap}
                className={`${ci >= 4 ? 'hidden sm:flex' : 'flex'} items-center gap-2 border-b py-1 text-[11.5px] font-medium sm:py-1.5 sm:text-[12px] ${styles.divider} ${styles.chip}`}
              >
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#E85D04]" />
                <span className="truncate">{cap}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenContact(service.inquiryLabel)}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors sm:flex-none sm:px-5 sm:py-3 ${styles.primaryBtn}`}
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onOpenLightbox(service.gallery, 0)}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors sm:flex-none sm:px-5 sm:py-3 ${styles.secondaryBtn}`}
            >
              <Maximize2 className="h-3.5 w-3.5 shrink-0" />
              <span>Gallery</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export function ServicesStackSection({
  onOpenLightbox,
  onOpenContact,
}: ServicesStackSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [currentIdx, setCurrentIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Only update React state when the chapter index actually changes (prevents per-pixel re-renders!)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(TOTAL - 1, Math.max(0, Math.floor(v * TOTAL)));
    setCurrentIdx((prev) => (prev === next ? prev : next));
  });

  const scrollToLayer = (idx: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = trackRef.current.offsetHeight - window.innerHeight;
    const targetY = sectionTop + (idx / (TOTAL - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative z-30 bg-[#0A0A0B] text-[#F5F2EC]">
      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-20 sm:px-10 sm:pt-32 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F5F2EC]/60">
              <span className="text-[#E85D04]">02</span>
              <span>—</span>
              <span>Our Disciplines</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              Eight disciplines.{' '}
              <em className="font-serif font-normal italic text-[#E85D04]">
                One layered engine.
              </em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#F5F2EC]/62">
            Scroll through each capability layer as it glides into focus, seamlessly merging from strategy to global execution.
          </p>
        </div>
      </div>

      {/* MOBILE & TABLET (<1024px): Buttery Native CSS Sticky Card Stack */}
      <div className="mx-auto max-w-2xl space-y-10 px-4 pb-20 lg:hidden">
        {SERVICE_STACK.map((service, idx) => (
          <MobileStickyCard
            key={service.id}
            service={service}
            idx={idx}
            onOpenLightbox={onOpenLightbox}
            onOpenContact={onOpenContact}
          />
        ))}
      </div>

      {/* DESKTOP (≥1024px): Full Scroll-Driven Framer Motion Merging Layer Deck */}
      <div
        ref={trackRef}
        className="relative hidden lg:block"
        style={{ height: `${TOTAL * 78}vh` }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.025]">
            <span className="font-display text-[38vw] font-black leading-none tracking-tighter text-white">
              {String(currentIdx + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Vertical Chapter Progress Rail */}
          <div className="absolute right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex">
            {SERVICE_STACK.map((s, idx) => {
              const active = idx === currentIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToLayer(idx)}
                  aria-label={`Jump to ${s.title}`}
                  className="group flex items-center gap-2 py-1"
                >
                  <span
                    className={`rounded-full transition-all duration-300 ${
                      active
                        ? 'h-6 w-1.5 bg-[#E85D04]'
                        : 'h-2 w-1 bg-white/25 group-hover:h-4 group-hover:bg-white/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom Counter Pill */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/12 bg-[#0A0A0B]/85 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
            <span className="text-[#E85D04]">
              {String(currentIdx + 1).padStart(2, '0')}
            </span>
            <span className="h-px w-5 bg-white/20" />
            <span>{String(TOTAL).padStart(2, '0')}</span>
            <span className="text-white/45">
              · {SERVICE_STACK[currentIdx].title} {SERVICE_STACK[currentIdx].italicWord}
            </span>
          </div>

          {SERVICE_STACK.map((service, idx) => (
            <DesktopStackedLayerCard
              key={service.id}
              service={service}
              idx={idx}
              scrollProgress={scrollYProgress}
              isInteractive={idx === currentIdx}
              onOpenLightbox={onOpenLightbox}
              onOpenContact={onOpenContact}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
