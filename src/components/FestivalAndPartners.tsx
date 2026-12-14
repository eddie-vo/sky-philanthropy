import { Play, Calendar, MapPin, Award, ExternalLink } from 'lucide-react';
import { ORG, SPONSORS } from '../data/siteData';

export function FestivalAndPartners() {
  return (
    <section id="impact" className="py-20 lg:py-28 bg-white border-y border-slate-200/80 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Flagship Cultural Event Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-700 mb-3">
              Flagship Community Benefit
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-950 leading-tight mb-5">
              Boston Annual Ukrainian Festival
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              Each year, Sky Philanthropy unites thousands of neighbors, classical musicians,
              folk ensembles, civic leaders, and local sponsors in Boston to celebrate
              Ukrainian heritage while raising critical funds for humanitarian relief.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-alabaster border border-slate-200/70">
                <MapPin className="w-5 h-5 text-navy-800 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-navy-950">Greater Boston</div>
                  <div className="text-xs text-slate-600">
                    Accessible to all via Mass Cultural Council’s Card to Culture
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-alabaster border border-slate-200/70">
                <Calendar className="w-5 h-5 text-navy-800 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-navy-950">7+ Hours of Broadcast</div>
                  <div className="text-xs text-slate-600">
                    Recorded live with Brightcove &amp; WCVB 5 ABC media support
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={ORG.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
              >
                <Play className="w-4 h-4 fill-gold-400 text-gold-400" />
                <span>Watch Festival Highlights</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href="#contact"
                className="text-sm font-semibold text-navy-800 hover:text-navy-950 underline underline-offset-4 decoration-gold-500"
              >
                Become a Festival Sponsor
              </a>
            </div>
          </div>

          {/* Festival Video Visual Frame */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-editorial border border-slate-200 bg-navy-950 group">
              <img
                src={ORG.festivalPoster}
                alt="Boston Annual Ukrainian Festival Main Stage"
                className="w-full aspect-video object-cover opacity-90 group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent flex flex-col justify-end p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded bg-gold-400 text-navy-950 text-[11px] font-bold uppercase tracking-wider mb-2">
                      Full Broadcast Archive
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-white font-semibold">
                      Boston Ukrainian Festival — Live Performances &amp; Tributes
                    </h3>
                  </div>
                  <a
                    href={ORG.youtubeChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Watch video highlights on YouTube"
                    className="w-14 h-14 rounded-full bg-gold-400 hover:bg-gold-300 text-navy-950 flex items-center justify-center shrink-0 shadow-lg transition-transform group-hover:scale-105"
                  >
                    <Play className="w-6 h-6 fill-navy-950 ml-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sponsors & Community Partners Directory */}
        <div className="pt-14 border-t border-slate-200/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-navy-700 mb-2">
                <Award className="w-4 h-4 text-gold-600" />
                <span>Sponsors &amp; Community Partners</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950">
                Backed by civic institutions, media leaders &amp; local businesses.
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              We are deeply grateful to the organizations whose generosity makes our
              humanitarian shipments and annual cultural festival possible.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {SPONSORS.map((sponsor) => (
              <div
                key={sponsor.name}
                className="rounded-xl bg-alabaster border border-slate-200/80 px-4 py-4 flex flex-col justify-between hover:border-navy-700/30 hover:bg-white transition-all"
              >
                <div className="text-sm font-semibold text-navy-950 leading-snug">
                  {sponsor.name}
                </div>
                <div className="text-[11px] font-medium text-slate-500 mt-2">
                  {sponsor.category}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
