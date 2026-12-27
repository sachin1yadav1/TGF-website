import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Mail, Phone, Send, X } from 'lucide-react';
import { BRAND, INQUIRY_SERVICES } from '../data/siteContent';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ContactModalProps {
  isOpen: boolean;
  defaultService?: string;
  onClose: () => void;
}

export function ContactModal({ isOpen, defaultService, onClose }: ContactModalProps) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: defaultService || INQUIRY_SERVICES[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: '',
        phone: '',
        email: '',
        service: INQUIRY_SERVICES[0],
        message: '',
      });
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07050f]/85 p-3 backdrop-blur-xl sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto overflow-x-hidden rounded-3xl border border-white/12 bg-[#0E0E10] shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
          >
            {/* Accent glow clipped cleanly inside modal bounds */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#E85D04]/18 blur-[100px]" />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact modal"
              className="absolute right-4 top-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#1c1c1f] text-white transition-colors hover:border-[#E85D04] hover:bg-[#E85D04] sm:right-5 sm:top-5"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative z-10 p-5 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-12 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Inquiry Received!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-white/70">
                    Thank you for reaching out to The Ganges Factor. Our team will connect with you shortly to plan your campaign.
                  </p>
                </motion.div>
              ) : (
                <>
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6400]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff6400]" />
                    Start a Conversation
                  </span>
                  <h3 className="mt-2 pr-10 font-display text-2xl font-bold text-white sm:text-3xl">
                    Let’s Build Something Unforgettable
                  </h3>
                  <p className="mt-1.5 text-sm text-white/65">
                    Share your brief and our brand growth specialists will respond fast.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-white/70">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#ff6400] focus:bg-white/[0.07]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-white/70">
                          Phone No. *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#ff6400] focus:bg-white/[0.07]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-white/70">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#ff6400] focus:bg-white/[0.07]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-white/70">
                          Service Interest
                        </label>
                        <select
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full rounded-xl border border-white/12 bg-[#18181B] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#E85D04]"
                        >
                          {INQUIRY_SERVICES.map((srv) => (
                            <option key={srv} value={srv} className="bg-[#0E0E10] text-white">
                              {srv}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-white/70">
                        Project Details
                      </label>
                      <textarea
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about your brand, campaign goals, city or timeline..."
                        className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#ff6400] focus:bg-white/[0.07]"
                      />
                    </div>

                    <div className="flex flex-col-reverse items-center justify-between gap-4 pt-2 sm:flex-row">
                      <div className="flex flex-wrap items-center gap-4 text-xs text-white/60">
                        <a href={BRAND.phones[0].href} className="flex items-center gap-1.5 hover:text-white">
                          <Phone className="h-3.5 w-3.5 text-[#ff6400]" />
                          {BRAND.phones[0].label}
                        </a>
                        <a href={`mailto:${BRAND.email}`} className="flex items-center gap-1.5 hover:text-white">
                          <Mail className="h-3.5 w-3.5 text-[#ff6400]" />
                          {BRAND.email}
                        </a>
                      </div>
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E85D04] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#ff6d12] sm:w-auto"
                      >
                        <span>Send Brief</span>
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
