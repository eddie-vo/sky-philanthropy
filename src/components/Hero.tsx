import { ArrowRight, Heart, Users, CheckCircle2 } from 'lucide-react';
import { ORG, IMPACT_STATS } from '../data/siteData';

export function Hero() {
  return (
    <section className="relative bg-navy-950 text-white overflow-hidden">
      {/* Full-bleed background photo with refined dark editorial scrim */}
      <div className="absolute inset-0">
        <img
          src={ORG.heroImage}
          alt="Sky Philanthropy volunteers preparing humanitarian aid boxes for Ukraine"
          className="w-full h-full object-cover object-center opacity-50 scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" />
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs sm:text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-gold-400" />
            <span>Greater Boston &amp; Ukraine · Giving is a Privilege</span>
          </div>

          {/* Editorial Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.08] mb-6">
            We help people in crisis.{' '}
            <span className="text-gold-400 italic font-normal">
              Those who give live longer.
            </span>
          </h1>

          {/* Mission Subheadline */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-200/95 leading-relaxed max-w-2xl mb-9">
            Founded by Ukrainian-American leaders Olga Lisovska and Natasha Sky,{' '}
            <strong className="font-semibold text-white">Sky Philanthropy</strong> is a
            501(c)(3) nonprofit delivering life-saving vehicles, emergency medical supplies,
            children’s relief, and cultural unity where it is needed most.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
            <a
              href="#donate"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-gold-400 hover:bg-gold-300 text-navy-950 font-bold text-base shadow-lg shadow-gold-500/20 transition-all hover:-translate-y-0.5"
            >
              <Heart className="w-5 h-5 fill-navy-950" />
              <span>Support Our Mission</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-base transition-all"
            >
              <Users className="w-5 h-5 text-gold-300" />
              <span>Volunteer or Partner</span>
            </a>
          </div>

          {/* Inline Trust Reassurance */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Direct delivery to verified hospitals &amp; centers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Registered 501(c)(3) · EIN {ORG.ein}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Integrated Impact Metrics Band */}
      <div className="relative border-t border-white/10 bg-navy-900/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-gold-400/70 pl-4">
                <div className="font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-gold-300 mt-0.5">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-300/80 mt-1 leading-snug">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
