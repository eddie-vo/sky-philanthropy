import { useState } from 'react';
import { Mail, ArrowRight, X, Award, Users } from 'lucide-react';
import { FOUNDERS, BOARD_OF_DIRECTORS, type Founder } from '../data/siteData';

export function Leadership() {
  const [selectedFounder, setSelectedFounder] = useState<Founder | null>(null);

  return (
    <section id="team" className="py-20 lg:py-28 bg-navy-950 text-white relative overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 hero-grain pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400 mb-3">
            Our Leadership
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-5">
            Founded by two Ukrainian-American women dedicated to action.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Sky Philanthropy is a registered 501(c)(3) charitable organization built on
            direct accountability, cultural diplomacy, and grassroots mobilization.
          </p>
        </div>

        {/* Co-Founders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {FOUNDERS.map((founder) => (
            <article
              key={founder.id}
              className="rounded-2xl bg-navy-900/90 border border-white/10 overflow-hidden flex flex-col sm:flex-row shadow-editorial hover:border-gold-400/35 transition-colors"
            >
              <div className="sm:w-56 md:w-60 shrink-0 bg-navy-800 relative">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="w-full h-72 sm:h-full object-cover object-top"
                />
              </div>

              <div className="p-7 flex flex-col justify-between flex-1">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-gold-400 mb-1.5">
                    {founder.role}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-3">
                    {founder.name}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    {founder.shortBio}
                  </p>

                  <ul className="space-y-1.5 mb-6">
                    {founder.credentials.map((cred) => (
                      <li
                        key={cred}
                        className="flex items-center gap-2 text-xs text-slate-200"
                      >
                        <Award className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setSelectedFounder(founder)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300 transition-colors"
                  >
                    <span>Read Full Biography</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={`mailto:${founder.email}`}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{founder.email}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Board of Directors Strip */}
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-gold-400/15 border border-gold-400/30 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-white">
                Board of Directors
              </h3>
              <p className="text-sm text-slate-300 mt-0.5">
                Providing fiduciary oversight and strategic governance for our 501(c)(3) mission.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {BOARD_OF_DIRECTORS.map((member) => (
              <div
                key={member.name}
                className="px-5 py-3 rounded-xl bg-navy-900 border border-white/10"
              >
                <div className="font-semibold text-white text-sm">{member.name}</div>
                <div className="text-xs text-gold-300/90">{member.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Biography Modal */}
      {selectedFounder && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="founder-modal-title"
          onClick={() => setSelectedFounder(null)}
        >
          <div
            className="bg-white text-slate-900 rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-navy-700">
                  {selectedFounder.role} · Sky Philanthropy
                </p>
                <h3
                  id="founder-modal-title"
                  className="font-serif text-2xl font-semibold text-navy-950"
                >
                  {selectedFounder.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFounder(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                aria-label="Close biography"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row gap-6 mb-6 items-start">
                <img
                  src={selectedFounder.image}
                  alt={selectedFounder.name}
                  className="w-32 h-36 rounded-xl object-cover object-top shrink-0 border border-slate-200"
                />
                <div className="space-y-2">
                  {selectedFounder.credentials.map((cred) => (
                    <div
                      key={cred}
                      className="inline-flex items-center gap-2 text-xs font-medium text-navy-900 bg-parchment px-3 py-1.5 rounded-full mr-2"
                    >
                      <Award className="w-3.5 h-3.5 text-gold-600" />
                      <span>{cred}</span>
                    </div>
                  ))}
                  <div className="pt-2">
                    <a
                      href={`mailto:${selectedFounder.email}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-navy-950"
                    >
                      <Mail className="w-4 h-4 text-gold-600" />
                      <span>{selectedFounder.email}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-slate-700 text-[15px] leading-relaxed">
                {selectedFounder.fullBio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
