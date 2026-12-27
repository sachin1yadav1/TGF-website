import { useState } from 'react';
import { Globe2, MapPin, Maximize2, ArrowUpRight } from 'lucide-react';
import {
  INTERNATIONAL_CITIES,
  INTERNATIONAL_PROJECTS,
  type MediaItem,
} from '../data/siteContent';

interface GlobalProjectsSectionProps {
  onOpenLightbox: (items: MediaItem[], index: number) => void;
}

const REGION_FILTERS = ['All', 'UAE', 'Germany'] as const;

export function GlobalProjectsSection({ onOpenLightbox }: GlobalProjectsSectionProps) {
  const [selectedCity, setSelectedCity] = useState('Dubai');
  const [regionFilter, setRegionFilter] = useState<(typeof REGION_FILTERS)[number]>('All');

  const filteredProjects =
    regionFilter === 'All'
      ? INTERNATIONAL_PROJECTS
      : INTERNATIONAL_PROJECTS.filter((p) => p.country === regionFilter);

  const lightboxItems: MediaItem[] = filteredProjects.map((p) => ({
    src: p.image,
    title: `${p.title} — ${p.location}`,
    caption: p.description,
  }));

  const activeCity =
    INTERNATIONAL_CITIES.find((c) => c.name === selectedCity) || INTERNATIONAL_CITIES[0];

  return (
    <section
      id="global"
      className="relative z-40 overflow-x-clip bg-[#0A0A0B] py-24 text-[#F5F2EC] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top Executive Header + Key Metrics */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F5F2EC]/60">
              <span className="text-[#E85D04]">04</span>
              <span>—</span>
              <span>Global Presence</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,4.3rem)] font-bold leading-[1.0] tracking-[-0.03em]">
              Delivered across{' '}
              <em className="font-serif font-normal italic text-[#E85D04]">
                14+ countries.
              </em>
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#F5F2EC]/68">
              Collaborating with global brands, governments, and tourism boards to deliver turnkey solutions—from ideation and creative to onsite pavilion implementation.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-white/12 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="font-display text-3xl font-bold text-white">14+</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EC]/50">
                Countries
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-white">7</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EC]/50">
                Global Hubs
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-[#E85D04]">8</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EC]/50">
                Showcases
              </p>
            </div>
          </div>
        </div>

        {/* Structured Map & 7-Hub Directory Grid */}
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Structured 7 Global Hubs Cards */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INTERNATIONAL_CITIES.map((city, idx) => {
                const active = city.name === selectedCity;
                return (
                  <button
                    key={city.name}
                    type="button"
                    onClick={() => setSelectedCity(city.name)}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${
                      active
                        ? 'border-[#E85D04] bg-[#E85D04]/12 text-white'
                        : 'border-white/10 bg-[#141416] text-[#F5F2EC]/80 hover:border-white/25 hover:bg-[#1a1a1d]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                          active
                            ? 'bg-[#E85D04] text-white'
                            : 'bg-white/6 text-[#F5F2EC]/55'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-white">
                          {city.name}
                        </p>
                        <p className="text-[11px] text-[#F5F2EC]/55">
                          {city.country}
                        </p>
                      </div>
                    </div>
                    <MapPin
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-[#E85D04]' : 'text-white/25'
                      }`}
                    />
                  </button>
                );
              })}

              {/* Highlight Active Hub Card */}
              <div className="flex items-center gap-3 rounded-2xl border border-[#E85D04]/30 bg-gradient-to-br from-[#1b1410] to-[#121214] p-4 sm:col-span-2">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E85D04] text-white">
                  <Globe2 className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E85D04]">
                    Active Regional Hub
                  </p>
                  <p className="mt-0.5 truncate font-display text-base font-bold text-white">
                    {activeCity.name}, {activeCity.country} — {activeCity.region}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#F5F2EC]/48">
              Turnkey international delivery supported by dedicated regional associates across North America, Europe, South East Asia, and GCC & Africa.
            </p>
          </div>

          {/* Right: Cleanly Framed Global Map Panel */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#141416] p-3 lg:col-span-7">
            <div className="relative flex-1 overflow-hidden rounded-2xl bg-white">
              <img
                src="https://cdn1.crazyhost.in/tgf/images/presence-intl.jpg"
                alt="TGF Global Presence Map — London, Berlin, Prague, Dubai, Muscat, Dhaka, Bangkok"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col items-start justify-between gap-2 px-3 pb-1 pt-3 text-[10px] uppercase tracking-[0.14em] text-[#F5F2EC]/55 sm:flex-row sm:items-center sm:text-[11px]">
              <span>Global Operations Footprint</span>
              <span className="text-[#E85D04]">London · Berlin · Prague · Dubai · Muscat · Dhaka · Bangkok</span>
            </div>
          </div>
        </div>

        {/* International Projects Showcase Grid */}
        <div id="international-projects" className="mt-20 border-t border-white/12 pt-16">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E85D04]">
                Global Portfolio
              </span>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                International <em className="font-serif font-normal italic">Projects</em>
              </h3>
            </div>

            {/* Clean Filter Pills */}
            <div className="inline-flex rounded-full border border-white/12 bg-[#141416] p-1">
              {REGION_FILTERS.map((rf) => {
                const active = regionFilter === rf;
                return (
                  <button
                    key={rf}
                    type="button"
                    onClick={() => setRegionFilter(rf)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#E85D04] text-white'
                        : 'text-[#F5F2EC]/65 hover:text-white'
                    }`}
                  >
                    {rf === 'All' ? 'All Projects' : rf}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenLightbox(lightboxItems, idx)}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141416] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E85D04]/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1b1b1e]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    {project.tag}
                  </span>
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h4 className="font-display text-base font-bold text-[#F5F2EC] transition-colors group-hover:text-[#E85D04]">
                      {project.title}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#F5F2EC]/58">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs font-medium text-[#F5F2EC]/65">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#E85D04]" />
                      {project.location}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/35 transition-colors group-hover:text-[#E85D04]" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
