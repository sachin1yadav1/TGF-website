import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ZoomIn } from 'lucide-react';
import { APPROACH_STEPS, BRAND, type MediaItem } from '../data/siteContent';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';

interface AboutSectionProps {
  onOpenLightbox: (items: MediaItem[], index: number) => void;
  onNavigate: (selector: string) => void;
}

export function AboutSection({ onOpenLightbox, onNavigate }: AboutSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 45%'],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="about"
      className="relative z-20 -mt-4 overflow-x-clip rounded-t-[2rem] bg-[#F5F2EC] pb-20 pt-16 text-[#0A0A0B] shadow-[0_-24px_80px_rgba(0,0,0,0.45)] sm:rounded-t-[3.5rem] sm:pb-32 sm:pt-28 lg:-mt-[12vh]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Eyebrow + Divider */}
        <div className="flex items-center justify-between border-b border-[#0A0A0B]/12 pb-5">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0A0A0B]/60">
            <span className="text-[#E85D04]">01</span>
            <span>—</span>
            <span>Our Philosophy & Story</span>
          </div>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-[#0A0A0B]/45 sm:block">
            Est. Collective · India & Global
          </span>
        </div>

        {/* Oversized Editorial Statement */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-[clamp(2rem,4.3vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0A0A0B]">
              We know how to build brand awareness{' '}
              <em className="font-serif font-normal italic text-[#E85D04]">
                best & effectively.
              </em>
            </h2>
            <p className="mt-5 font-serif text-2xl italic text-[#0A0A0B]/62 sm:text-3xl">
              “We can do a lot with a little, to reach the right audience.”
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <p className="text-base leading-[1.78] text-[#0A0A0B]/74 sm:text-[17px]">
              {BRAND.aboutStory}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0B]/12 pt-6">
              <img
                src={BRAND.logoFull}
                alt="TGF — The Ganges Factor"
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => onNavigate('#services')}
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0B] transition-colors hover:text-[#E85D04]"
              >
                <span>Explore Disciplines</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* 7-Step Progressive Growth Engine */}
        <div ref={timelineRef} className="mt-24 pt-12 border-t border-[#0A0A0B]/12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E85D04]">
                The 7-Step Methodology
              </span>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#0A0A0B] sm:text-4xl">
                Every project follows a{' '}
                <em className="font-serif font-normal italic">disciplined rhythm.</em>
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  [
                    {
                      src: 'https://cdn1.crazyhost.in/tgf/images/flow-process.jpg',
                      title: 'The Ganges Factor — 7-Step Growth Engine',
                      caption: 'Listen → Understand → Explore → Create → Optimize → Deploy → Assess',
                    },
                  ],
                  0
                )
              }
              className="inline-flex items-center gap-2 self-start border-b border-[#0A0A0B]/30 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0B] transition-colors hover:border-[#E85D04] hover:text-[#E85D04]"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>View Process Diagram</span>
            </button>
          </div>

          {/* Scroll-Linked Progress Line */}
          <div className="relative mt-10 h-[2px] w-full bg-[#0A0A0B]/10">
            <motion.div
              style={{ scaleX: lineScaleX }}
              className="absolute inset-y-0 left-0 w-full origin-left bg-[#E85D04]"
            />
          </div>

          {/* Interactive 7 Steps Row */}
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
            {APPROACH_STEPS.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="group text-left"
                >
                  <span
                    className={`block text-[11px] font-bold tracking-[0.18em] transition-colors ${
                      isSelected ? 'text-[#E85D04]' : 'text-[#0A0A0B]/35 group-hover:text-[#0A0A0B]/70'
                    }`}
                  >
                    {item.step}
                  </span>
                  <h4
                    className={`mt-2 font-display text-lg font-bold transition-colors ${
                      isSelected ? 'text-[#0A0A0B]' : 'text-[#0A0A0B]/55 group-hover:text-[#0A0A0B]'
                    }`}
                  >
                    {item.title}
                  </h4>
                  <p
                    className={`mt-2 text-xs leading-relaxed transition-colors ${
                      isSelected ? 'text-[#0A0A0B]/78' : 'text-[#0A0A0B]/48'
                    }`}
                  >
                    {item.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
