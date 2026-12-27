import { useEffect, useRef } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  FEATURED_CASE_STUDY,
  RECENT_WORK,
  type CampaignWork,
} from '../data/siteContent';

interface RecentWorkSectionProps {
  onSelectCampaign: (campaign: CampaignWork) => void;
}

function AutoPlayCampaignCard({
  item,
  onSelect,
}: {
  item: CampaignWork;
  onSelect: (c: CampaignWork) => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Autoplay muted video automatically whenever card is in the viewport
  useEffect(() => {
    if (item.type !== 'video' || !item.videoUrl) return;
    const videoEl = videoRef.current;
    const cardEl = cardRef.current;
    if (!videoEl || !cardEl) return;

    // Attempt immediate autoplay on mount for visible cards
    videoEl.muted = true;
    videoEl.play().catch(() => {});

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.muted = true;
          videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(cardEl);
    return () => observer.disconnect();
  }, [item.type, item.videoUrl]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(item)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#0A0A0B]/10 bg-white text-left shadow-[0_6px_24px_rgba(10,10,11,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E85D04]/45 hover:shadow-[0_18px_40px_rgba(10,10,11,0.12)]"
    >
      {/* Media Frame */}
      <div className="relative aspect-[9/13] w-full overflow-hidden bg-[#111113]">
        {item.type === 'video' && item.videoUrl ? (
          <video
            ref={videoRef}
            src={item.videoUrl}
            poster={item.posterUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <img
            src={item.posterUrl}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Soft bottom gradient for crisp controls */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

        {/* Expand / Play button */}
        <span className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F2EC] text-[#0A0A0B] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E85D04] group-hover:text-white">
          {item.type === 'video' ? (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          ) : (
            <ArrowUpRight className="h-4 w-4" />
          )}
        </span>
      </div>

      {/* Proper Structured Card Footer */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E85D04]">
              {item.brand}
            </span>
            <span className="text-[11px] font-medium text-[#0A0A0B]/45">
              {item.year}
            </span>
          </div>
          <h4 className="mt-1.5 font-display text-base font-bold leading-snug text-[#0A0A0B] transition-colors group-hover:text-[#E85D04] sm:text-[17px]">
            {item.title}
          </h4>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#0A0A0B]/60">
            {item.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#0A0A0B]/8 pt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0B]/65">
          <span>{item.category}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#E85D04] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </button>
  );
}

export function RecentWorkSection({ onSelectCampaign }: RecentWorkSectionProps) {
  return (
    <section
      id="work"
      className="relative z-40 -mt-10 overflow-x-clip rounded-t-[2.5rem] bg-[#F5F2EC] py-24 text-[#0A0A0B] shadow-[0_-24px_80px_rgba(0,0,0,0.45)] sm:rounded-t-[3.5rem] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Eyebrow Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0A0A0B]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0A0A0B]/60">
              <span className="text-[#E85D04]">03</span>
              <span>—</span>
              <span>Selected Campaigns</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,4.3rem)] font-bold leading-[1.0] tracking-[-0.03em]">
              Work that commands{' '}
              <em className="font-serif font-normal italic text-[#E85D04]">
                attention.
              </em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#0A0A0B]/64">
            Live muted autoplay campaign films—click any card to open the full HD player with sound.
          </p>
        </div>

        {/* Featured 360° Case Study Spread */}
        <div className="mt-12 grid items-center gap-10 rounded-[2rem] border border-[#0A0A0B]/10 bg-[#0A0A0B] p-6 text-[#F5F2EC] sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E85D04]">
              {FEATURED_CASE_STUDY.eyebrow}
            </span>
            <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              {FEATURED_CASE_STUDY.title}
            </h3>
            <p className="mt-2 font-serif text-2xl italic text-[#F5F2EC]/68">
              {FEATURED_CASE_STUDY.subtitle}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-[1.7] text-[#F5F2EC]/72 sm:text-base">
              {FEATURED_CASE_STUDY.summary}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-white/12 pt-7 sm:grid-cols-3">
              {FEATURED_CASE_STUDY.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {s.value}
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F5F2EC]/50">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onSelectCampaign(RECENT_WORK[1])}
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#E85D04] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#ff6e14]"
            >
              <Play className="h-3.5 w-3.5 fill-white" />
              <span>Watch Full Film</span>
            </button>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <button
              type="button"
              onClick={() => onSelectCampaign(RECENT_WORK[5])}
              className="group overflow-hidden rounded-2xl border border-white/12 shadow-2xl"
            >
              <img
                src={FEATURED_CASE_STUDY.image}
                alt={FEATURED_CASE_STUDY.title}
                className="max-h-[480px] w-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </div>
        </div>

        {/* Unified 4-Column Campaign Card Grid — Open trailing slot ready for future campaigns */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RECENT_WORK.map((item) => (
            <AutoPlayCampaignCard
              key={item.id}
              item={item}
              onSelect={onSelectCampaign}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
