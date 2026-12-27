import { TEAM_MEMBERS, type TeamCategory } from '../data/siteContent';

// Keep clean tight framing on the two source photos with baked borders
const IMAGE_CLASS: Record<string, string> = {
  sanjay: 'scale-[1.28] object-center',
  roheet: 'scale-[1.12] object-[30%_top]',
};

const GROUPS: Array<{
  key: Exclude<TeamCategory, 'All'>;
  title: string;
}> = [
  { key: 'Leadership', title: 'Leadership' },
  { key: 'Senior Management', title: 'Senior Management' },
  { key: 'Core Team', title: 'Core Team' },
  { key: 'International Associates', title: 'International Associates' },
];

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative z-40 bg-white py-24 text-[#0A0A0B] sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        {/* Quiet Executive Header */}
        <div className="max-w-2xl pb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E85D04]">
            06 — Our Team
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0A0A0B]">
            The people who lead{' '}
            <em className="font-serif font-normal italic">our work.</em>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5F5D59]">
            Over a century of combined leadership across media, experiential marketing, exhibitions, creative, retail, and global markets.
          </p>
        </div>

        {/* Pure Flat Editorial Rows — Zero Shadows, Zero Card Boxes, Zero Clutter */}
        <div className="space-y-20">
          {GROUPS.map((group) => {
            const members = TEAM_MEMBERS.filter((m) => m.category === group.key);
            return (
              <div
                key={group.key}
                className="grid gap-8 border-t border-[#0A0A0B]/10 pt-10 lg:grid-cols-12"
              >
                {/* Left Clean Group Title Column */}
                <div className="lg:col-span-3">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#0A0A0B]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#8A857E]">
                    {members.length} {members.length === 1 ? 'Member' : 'Members'}
                  </p>
                </div>

                {/* Right Clean Flat Portrait Grid */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-9">
                  {members.map((member) => {
                    const imgClass = IMAGE_CLASS[member.id] ?? 'object-top';
                    return (
                      <div key={member.id}>
                        <div className="aspect-square w-full overflow-hidden rounded-md bg-[#F2F0EC]">
                          <img
                            src={member.image}
                            alt={member.name}
                            loading="lazy"
                            className={`h-full w-full object-cover ${imgClass}`}
                          />
                        </div>
                        <h4 className="mt-3.5 font-display text-[15px] font-semibold leading-snug text-[#0A0A0B]">
                          {member.name}
                        </h4>
                        <p className="mt-0.5 text-[13px] leading-snug text-[#68645E]">
                          {member.role}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
