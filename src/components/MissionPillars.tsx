import { Truck, HeartHandshake, Cross, Users, Music, ArrowUpRight } from 'lucide-react';
import { PROGRAM_PILLARS, type ProgramPillar } from '../data/siteData';

function PillarIcon({ name }: { name: ProgramPillar['iconName'] }) {
  const cls = 'w-6 h-6 text-navy-900';
  switch (name) {
    case 'truck':
      return <Truck className={cls} />;
    case 'heart':
      return <HeartHandshake className={cls} />;
    case 'medical':
      return <Cross className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'music':
      return <Music className={cls} />;
  }
}

export function MissionPillars() {
  return (
    <section id="mission" className="py-20 lg:py-28 bg-alabaster scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 lg:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-700 mb-3">
            Our Core Programs
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-950 leading-tight mb-5">
            Five pillars of direct humanitarian action and cultural solidarity.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every dollar raised fuels tangible, verified aid—from emergency cargo trucks and
            hospital medical supplies to children’s rehabilitation and community-building
            cultural events across Massachusetts.
          </p>
        </div>

        {/* 5-Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAM_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              className={`group relative rounded-2xl p-7 transition-all duration-300 border ${
                idx === 0
                  ? 'bg-navy-900 text-white border-navy-800 shadow-editorial'
                  : 'bg-white text-slate-900 border-slate-200/90 hover:border-navy-700/30 shadow-card hover:shadow-editorial'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    idx === 0
                      ? 'bg-gold-400 text-navy-950'
                      : 'bg-parchment border border-slate-200/80'
                  }`}
                >
                  <PillarIcon name={pillar.iconName} />
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    idx === 0
                      ? 'bg-white/10 text-gold-300 border border-white/15'
                      : 'bg-navy-900/5 text-navy-800'
                  }`}
                >
                  {pillar.metric}
                </span>
              </div>

              <h3
                className={`font-serif text-2xl font-semibold mb-3 ${
                  idx === 0 ? 'text-white' : 'text-navy-950'
                }`}
              >
                {pillar.title}
              </h3>

              <p
                className={`text-sm sm:text-[15px] leading-relaxed ${
                  idx === 0 ? 'text-slate-200' : 'text-slate-600'
                }`}
              >
                {pillar.description}
              </p>
            </div>
          ))}

          {/* 6th Grid Card: Direct Impact Callout */}
          <div className="rounded-2xl p-7 bg-gradient-to-br from-parchment to-amber-50/70 border border-gold-500/30 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy-800 mb-3">
                Join the Effort
              </p>
              <h3 className="font-serif text-2xl font-semibold text-navy-950 mb-3">
                Have supplies, skills, or corporate matching to contribute?
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-6">
                We partner with local businesses, hospitals, schools, and volunteers across
                New England to maximize every shipment sent to Ukraine.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#donate"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
              >
                <span>Donate Now</span>
                <ArrowUpRight className="w-4 h-4 text-gold-400" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-navy-900 text-sm font-semibold hover:bg-navy-900/5 transition-colors"
              >
                <span>Contact Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
