import { MapPin } from 'lucide-react';
import { INDIA_HUBS } from '../data/siteContent';

// All 26 official client logos extracted directly from tgfglobal.co's Corporate Logo Collage
const CLIENT_LOGOS = [
  { name: 'Fujifilm', file: 'https://cdn1.crazyhost.in/tgf/images/logos/fujifilm.png' },
  { name: 'Qatar Airways', file: 'https://cdn1.crazyhost.in/tgf/images/logos/qatar-airways.png' },
  { name: 'HSBC', file: 'https://cdn1.crazyhost.in/tgf/images/logos/hsbc.png' },
  { name: 'Vodafone', file: 'https://cdn1.crazyhost.in/tgf/images/logos/vodafone.png' },
  { name: 'ASICS', file: 'https://cdn1.crazyhost.in/tgf/images/logos/asics.png' },
  { name: 'Yokohama', file: 'https://cdn1.crazyhost.in/tgf/images/logos/yokohama.png' },
  { name: 'Sharp', file: 'https://cdn1.crazyhost.in/tgf/images/logos/sharp.png' },
  { name: 'Bajaj Allianz', file: 'https://cdn1.crazyhost.in/tgf/images/logos/bajaj-allianz.png' },
  { name: 'Forever New', file: 'https://cdn1.crazyhost.in/tgf/images/logos/forever-new.png' },
  { name: 'Biba', file: 'https://cdn1.crazyhost.in/tgf/images/logos/biba.png' },
  { name: 'Lotus Herbals', file: 'https://cdn1.crazyhost.in/tgf/images/logos/lotus-herbals.png' },
  { name: 'Colorbar', file: 'https://cdn1.crazyhost.in/tgf/images/logos/colorbar.png', darkTile: true },
  { name: 'CenturyPly', file: 'https://cdn1.crazyhost.in/tgf/images/logos/centuryply.png' },
  { name: 'British Paints', file: 'https://cdn1.crazyhost.in/tgf/images/logos/british-paints.png' },
  { name: 'Red FM 93.5', file: 'https://cdn1.crazyhost.in/tgf/images/logos/red-fm.png' },
  { name: 'KEI Wires & Cables', file: 'https://cdn1.crazyhost.in/tgf/images/logos/kei-cables.png' },
  { name: 'Jindal India Ltd.', file: 'https://cdn1.crazyhost.in/tgf/images/logos/jindal-india.png' },
  { name: 'Terumo', file: 'https://cdn1.crazyhost.in/tgf/images/logos/terumo.png' },
  { name: 'IndianOil Petronas', file: 'https://cdn1.crazyhost.in/tgf/images/logos/indianoil-petronas.png' },
  { name: 'Pharmexcil', file: 'https://cdn1.crazyhost.in/tgf/images/logos/pharmexcil.png' },
  { name: 'Sterling', file: 'https://cdn1.crazyhost.in/tgf/images/logos/sterling.png' },
  { name: 'Firefox', file: 'https://cdn1.crazyhost.in/tgf/images/logos/firefox.png' },
  { name: 'Radico Khaitan', file: 'https://cdn1.crazyhost.in/tgf/images/logos/radico-khaitan.png' },
  { name: 'Inbrew Beverages', file: 'https://cdn1.crazyhost.in/tgf/images/logos/inbrew.png' },
  { name: 'Gen-X', file: 'https://cdn1.crazyhost.in/tgf/images/logos/gen-x.png' },
  { name: 'Partner Brand', file: 'https://cdn1.crazyhost.in/tgf/images/logos/girigroves.png' },
];

export function ClientsPresenceSection() {
  return (
    <section
      id="clients"
      className="relative z-40 overflow-x-clip rounded-t-[2.5rem] bg-[#F5F2EC] py-24 text-[#0A0A0B] shadow-[0_-24px_80px_rgba(0,0,0,0.45)] sm:rounded-t-[3.5rem] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Clients Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0A0A0B]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0A0A0B]/60">
              <span className="text-[#E85D04]">05</span>
              <span>—</span>
              <span>Client Reputation</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,4.5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              Trusted by{' '}
              <em className="font-serif font-normal italic text-[#E85D04]">
                500+ brands.
              </em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0A0A0B]/65 sm:text-base">
              Long-standing partnerships spanning global leaders and high-growth Indian brands across aviation, retail, automotive, healthcare, BFSI, and consumer tech.
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0B]/45">
            Selected Official Partners
          </p>
        </div>

        {/* Official Logo Tiles Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {CLIENT_LOGOS.map((brand) => (
            <div
              key={brand.file}
              title={brand.name}
              className={`group flex h-28 items-center justify-center rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E85D04]/45 hover:shadow-[0_12px_28px_rgba(10,10,11,0.08)] sm:h-32 ${
                brand.darkTile
                  ? 'border-black bg-black'
                  : 'border-[#0A0A0B]/10 bg-white shadow-[0_2px_12px_rgba(10,10,11,0.03)]'
              }`}
            >
              <img
                src={brand.file}
                alt={brand.name}
                loading="lazy"
                className="max-h-14 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-16"
              />
            </div>
          ))}
        </div>

        {/* Pan-India Presence — Balanced Executive Card */}
        <div className="mt-20 grid items-center gap-10 rounded-[2rem] border border-[#0A0A0B]/10 bg-white p-6 shadow-[0_12px_40px_rgba(10,10,11,0.04)] sm:p-10 lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E85D04]">
              Pan-India Network
            </span>
            <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
              Six regional hubs.{' '}
              <em className="font-serif font-normal italic">Nationwide speed.</em>
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#0A0A0B]/68 sm:text-base">
              Multi-city execution connecting strategic planning with local ground intelligence—so every cinema rollout, retail build, and live activation lands on time.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {INDIA_HUBS.map((hub) => (
                <div
                  key={hub.name}
                  className="rounded-xl border border-[#0A0A0B]/10 bg-[#F5F2EC]/70 p-4 transition-colors hover:border-[#E85D04]/45"
                >
                  <p className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0A0A0B]">
                    <MapPin className="h-3.5 w-3.5 text-[#E85D04]" />
                    {hub.name}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0B]/50">
                    {hub.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <img
              src="https://cdn1.crazyhost.in/tgf/images/presence-india.png"
              alt="TGF Presence Map — Delhi, Bhopal, Kolkata, Mumbai, Bengaluru, Chennai"
              className="max-h-[420px] w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
