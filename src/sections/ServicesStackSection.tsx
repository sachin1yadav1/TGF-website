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
        card: 'bg-[#F5F2EC] text-[#0A0A0B] border-[#0A0A0B]/10',
        muted: 'text-[#0A0A0B]/62',
        eyebrow: 'text-[#E85D04]',
        divider: 'border-[#0A0A0B]/12',
        chip: 'border-[#0A0A0B]/14 text-[#0A0A0B]/82',
        primaryBtn: 'bg-[#0A0A0B] text-[#F5F2EC] hover:bg-[#E85D04]',
        secondaryBtn: 'border-[#0A0A0B]/20 text-[#0A0A0B] hover:border-[#E85D04] hover:text-[#E85D04]',
        metric: 'text-[#0A0A0B]',
      };
    case 'charcoal':
      return {
        card: 'bg-[#171615] text-[#F5F2EC] border-white/10',
        muted: 'text-[#F5F2EC]/65',
        eyebrow: 'text-[#E85D04]',
        divider: 'border-white/12',
        chip: 'border-white/14 text-[#F5F2EC]/82',
        primaryBtn: 'bg-[#F5F2EC] text-[#0A0A0B] hover:bg-[#E85D04] hover:text-white',
        secondaryBtn: 'border-white/20 text-[#F5F2EC] hover:border-[#E85D04] hover:text-[#E85D04]',
        metric: 'text-[#F5F2EC]',
      };
    default:
      return {
        card: 'bg-[#0E0E10] text-[#F5F2EC] border-white/12',
        muted: 'text-[#F5F2EC]/65',
        eyebrow: 'text-[#E85D04]',
        divider: 'border-white/12',
        chip: 'border-white/14 text-[#F5F2EC]/82',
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
  onOpenLightbox: (items: MediaItem[], index: number) => void;
  onOpenContact: (serviceName: string) => void;
}

function StackedLayerCard({
  service,
  idx,
  scrollProgress,
  onOpenLightbox,
  onOpenContact,
}: StackedLayerCardProps) {
  const styles = getThemeStyles(service.theme);

  // Each card owns a clean slice of [0, 1] scroll progress
  const step = 1 / TOTAL;
  const enterStart = Math.max(0, (idx - 0.85) * step);
  const enterEnd = idx * step;
  const exitStart = (idx + 0.15) * step;
  const exitEnd = Math.min(1, (idx + 1.0) * step);

  // Layer glides UP smoothly over previous card, settles at 0, then scales down & disappears behind next layer!
  const y = useTransform(
    scrollProgress,
    idx === 0 ? [0, 1] : [enterStart, enterEnd, 1],
    idx === 0 ? ['0%', '0%'] : ['108%', '0%', '0%']
  );

  const scale = useTransform(
    scrollProgress,
    idx === TOTAL - 1 ? [0, 1] : [exitStart, exitEnd],
    idx === TOTAL - 1 ? [1, 1] : [1, 0.89]
  );

  const opacity = useTransform(
    scrollProgress,
    idx === TOTAL - 1 ? [0, 1] : [exitStart, Math.min(1, (idx + 0.88) * step)],
    idx === TOTAL - 1 ? [1, 1] : [1, 0]
  );

  const imgScale = useTransform(
    scrollProgress,
    idx === 0 ? [0, exitEnd] : [enterStart, enterEnd, exitEnd],
    idx === 0 ? [1.0, 1.08] : [1.14, 1.0, 1.08]
  );

  // Keep pointer events only on active/incoming visible layer
  const [interactive, setInteractive] = useState(idx === 0);
  useMotionValueEvent(scrollProgress, 'change', (latest) => {
    const activeIdx = Math.min(TOTAL - 1, Math.max(0, Math.round(latest * (TOTAL - 1))));
    // Also check continuous slice for safer click hit area
    const continuousIdx = Math.min(TOTAL - 1, Math.max(0, Math.floor(latest * TOTAL + 0.35)));
    setInteractive(idx === continuousIdx || idx === activeIdx);
  });

  return (
    <motion.div
      style={{
        y,
        scale,
        opacity,
        zIndex: idx + 1,
        pointerEvents: interactive ? 'auto' : 'none',
      }}
      className="absolute inset-0 flex items-center justify-center px-3 pb-14 pt-16 sm:px-8 sm:pb-14 sm:pt-24 lg:px-14"
    >
      <article
        className={`relative flex max-h-[calc(100svh-6.5rem)] w-full max-w-[1360px] origin-top flex-col-reverse overflow-hidden rounded-[1.5rem] border shadow-[0_-18px_70px_rgba(0,0,0,0.52)] sm:h-full sm:rounded-[2rem] lg:grid lg:max-h-[650px] lg:grid-cols-12 ${styles.card}`}
      >
        {/* Left Content Column */}
        <div
          data-lenis-prevent
          className="flex flex-1 flex-col justify-between overflow-y-auto p-4 sm:p-10 lg:col-span-6 lg:p-12"
        >
          {/* Top Index */}
          <div className={`flex items-center justify-between border-b pb-4 ${styles.divider}`}>
            <span className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${styles.eyebrow}`}>
              {service.index} / {String(TOTAL).padStart(2, '0')} — {service.eyebrow}
            </span>
            {service.highlightMetric && (
              <span className={`hidden text-right sm:block ${styles.metric}`}>
                <strong className="font-display text-lg font-bold tracking-tight">
                  {service.highlightMetric}
                </strong>
                <span className={`ml-1.5 text-[10px] uppercase tracking-wider ${styles.muted}`}>
                  {service.highlightLabel}
                </span>
              </span>
            )}
          </div>

          {/* Middle Headline & Description */}
          <div className="my-3 sm:my-7">
            <h3 className="font-display text-[clamp(1.6rem,4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.03em]">
              {service.title}{' '}
              <em className="font-serif font-normal italic text-[#E85D04]">
                {service.italicWord}
              </em>
            </h3>
            <p className={`mt-2.5 max-w-xl text-xs leading-[1.6] sm:mt-4 sm:text-[15.5px] sm:leading-[1.68] ${styles.muted}`}>
              {service.description}
            </p>

            {/* Clean Capabilities Grid */}
            <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:mt-6 sm:grid-cols-2 sm:gap-y-2">
              {service.capabilities.slice(0, 6).map((cap, ci) => (
                <div
                  key={cap}
                  className={`${ci >= 4 ? 'hidden sm:flex' : 'flex'} items-center gap-2 border-b py-1 text-[11.5px] font-medium sm:gap-2.5 sm:py-1.5 sm:text-[12.5px] ${styles.divider} ${styles.chip}`}
                >
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[#E85D04]" />
                  <span className="truncate">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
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
          className="group relative hidden overflow-hidden lg:col-span-6 lg:block"
        >
          <motion.img
            style={{ scale: imgScale }}
            src={service.image}
            alt={`${service.title} ${service.italicWord}`}
            className="h-full w-full object-cover transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
          <span className="absolute bottom-6 right-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            <Maximize2 className="h-3 w-3" />
            Inspect Work
          </span>
        </button>

        {/* Clean mobile image frame — natural aspect ratio, zero skinny bar cropping */}
        <button
          type="button"
          onClick={() => onOpenLightbox(service.gallery, 0)}
          aria-label={`Open ${service.title} ${service.italicWord} gallery`}
          className="group relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#141416] sm:aspect-[16/9] lg:hidden"
        >
          <img
            src={service.image}
            alt={`${service.title} ${service.italicWord}`}
            className="h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            <Maximize2 className="h-2.5 w-2.5" />
            Expand
          </span>
        </button>
      </article>
    </motion.div>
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

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const active = Math.min(TOTAL - 1, Math.max(0, Math.floor(v * TOTAL)));
    setCurrentIdx(active);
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
      <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-24 sm:px-10 sm:pt-32 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F5F2EC]/60">
              <span className="text-[#E85D04]">02</span>
              <span>—</span>
              <span>Our Disciplines</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,4.5rem)] font-bold leading-[1.0] tracking-[-0.035em]">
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

      {/* Tall Scroll Track Driving the Sticky Merging Layer Deck */}
      <div
        ref={trackRef}
        className="relative"
        style={{ height: `${TOTAL * 78}vh` }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Background chapter watermark */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.025]">
            <span className="font-display text-[38vw] font-black leading-none tracking-tighter text-white">
              {String(currentIdx + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Right Vertical Chapter Progress Rail (Desktop) */}
          <div className="fixed-none absolute right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex">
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

          {/* Bottom live layer counter pill */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 z-40 flex max-w-[92vw] -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/12 bg-[#0A0A0B]/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
            <span className="text-[#E85D04]">
              {String(currentIdx + 1).padStart(2, '0')}
            </span>
            <span className="h-px w-5 bg-white/20" />
            <span>{String(TOTAL).padStart(2, '0')}</span>
            <span className="hidden truncate text-white/45 sm:inline">
              · {SERVICE_STACK[currentIdx].title} {SERVICE_STACK[currentIdx].italicWord}
            </span>
          </div>

          {/* All 8 Layered Cards */}
          {SERVICE_STACK.map((service, idx) => (
            <StackedLayerCard
              key={service.id}
              service={service}
              idx={idx}
              scrollProgress={scrollYProgress}
              onOpenLightbox={onOpenLightbox}
              onOpenContact={onOpenContact}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
