import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CampaignWork, MediaItem } from '../data/siteContent';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface LightboxModalProps {
  items: MediaItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07050f]/94 p-4 backdrop-blur-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="fixed right-4 top-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#E85D04] hover:bg-[#E85D04] sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + items.length) % items.length);
                }}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-colors hover:border-[#ff6400] hover:bg-[#ff6400] sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % items.length);
                }}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-colors hover:border-[#ff6400] hover:bg-[#ff6400] sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-5xl flex-col items-center"
          >
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[76vh] w-auto rounded-2xl border border-white/12 object-contain shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
            />
            <div className="mt-5 text-center">
              <h4 className="font-display text-lg font-semibold text-white">
                {current.title}
              </h4>
              {current.caption && (
                <p className="mt-1 text-sm text-white/65">{current.caption}</p>
              )}
              {items.length > 1 && (
                <p className="mt-2 text-xs font-medium tracking-widest text-[#ff6400]">
                  {activeIndex + 1} / {items.length}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface VideoModalProps {
  campaign: CampaignWork | null;
  onClose: () => void;
}

export function VideoModal({ campaign, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!campaign) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [campaign, onClose]);

  return (
    <AnimatePresence>
      {campaign && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07050f]/95 p-4 backdrop-blur-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="fixed right-4 top-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#E85D04] hover:bg-[#E85D04] sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-y-auto rounded-3xl border border-white/12 bg-[#0E0E10] shadow-[0_32px_100px_rgba(0,0,0,0.85)] md:flex-row"
          >
            <div className="relative flex max-h-[75vh] flex-1 items-center justify-center bg-black">
              {campaign.type === 'video' && campaign.videoUrl ? (
                <video
                  src={campaign.videoUrl}
                  poster={campaign.posterUrl}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vh] w-full object-contain"
                />
              ) : (
                <img
                  src={campaign.posterUrl}
                  alt={campaign.title}
                  className="max-h-[75vh] w-full object-contain"
                />
              )}
            </div>

            <div className="flex flex-col justify-between p-6 md:w-80 md:p-8">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#ff6400]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#ff8a3d]">
                  {campaign.category}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {campaign.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#E85D04]">
                  {campaign.brand} · {campaign.year}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {campaign.description}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 w-full rounded-full border border-white/15 bg-white/5 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:border-[#ff6400] hover:bg-[#ff6400]"
              >
                Close Preview
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
