import { Link } from 'react-router-dom';
import { Heart, Facebook, Youtube, ShieldCheck } from 'lucide-react';
import { ORG } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Mission */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center bg-white rounded-xl px-4 py-2.5 mb-5">
              <img
                src={ORG.logo}
                alt="Sky Philanthropy"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md mb-5">
              Sky Philanthropy is a 501(c)(3) charitable organization helping people in
              crisis through vehicles and field equipment, children’s relief, emergency
              medical aid, volunteer mobilization, and cultural community programs.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>501(c)(3) Tax-Exempt · EIN {ORG.ein}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/#mission" className="hover:text-white transition-colors">
                  Mission &amp; Programs
                </Link>
              </li>
              <li>
                <Link to="/updates" className="hover:text-white transition-colors font-semibold text-gold-300">
                  Field Updates &amp; Photos
                </Link>
              </li>
              <li>
                <Link to="/#impact" className="hover:text-white transition-colors">
                  Boston Ukrainian Festival
                </Link>
              </li>
              <li>
                <Link to="/#team" className="hover:text-white transition-colors">
                  Leadership &amp; Board
                </Link>
              </li>
              <li>
                <Link to="/#donate" className="hover:text-white transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="hover:text-white transition-colors">
                  Contact &amp; Volunteer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400 mb-4">
              Contact &amp; Giving
            </h4>
            <div className="space-y-2 text-sm mb-6">
              <p>
                {ORG.addressLine1}, {ORG.addressLine2}
              </p>
              <p>
                <a
                  href={`mailto:${ORG.paypalEmail}`}
                  className="text-white hover:text-gold-300 transition-colors"
                >
                  {ORG.paypalEmail}
                </a>
              </p>
              <p className="text-slate-400">
                {ORG.phones.map((p, idx) => (
                  <span key={p.href}>
                    {idx > 0 && ' · '}
                    <a href={p.href} className="hover:text-white transition-colors">
                      {p.display}
                    </a>
                  </span>
                ))}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={ORG.paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-400 hover:bg-gold-300 text-navy-950 font-bold text-xs transition-colors"
              >
                <Heart className="w-3.5 h-3.5 fill-navy-950" />
                <span>Donate via PayPal</span>
              </a>
              <a
                href={ORG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sky Philanthropy on Facebook"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={ORG.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sky Philanthropy on YouTube"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Sky Philanthropy · Eddie Vo Company. All rights reserved.</p>
          <p>Giving is a Privilege · Newton, Massachusetts</p>
        </div>
      </div>
    </footer>
  );
}
