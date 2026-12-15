import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, ShieldCheck, ExternalLink } from 'lucide-react';
import { ORG } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Mission', to: '/#mission' },
  { label: 'Impact', to: '/#impact' },
  { label: 'Leadership', to: '/#team' },
  { label: 'Updates', to: '/updates', isRoute: true },
  { label: 'Donate', to: '/#donate' },
  { label: 'Contact', to: '/#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isUpdatesActive = location.pathname.startsWith('/updates');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top 501(c)(3) Institutional Trust Bar */}
      <div className="bg-navy-950 text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 sm:gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>501(c)(3) Verified Nonprofit</span>
            </span>
            <span className="hidden sm:inline text-white/25">|</span>
            <span className="hidden sm:inline text-slate-300 font-mono text-[11px]">
              EIN: {ORG.ein}
            </span>
            <span className="hidden md:inline text-white/25">|</span>
            <span className="hidden md:inline text-slate-300">
              100% Tax-Deductible Contributions
            </span>
          </div>
          <a
            href={ORG.paypalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-300 font-semibold transition-colors shrink-0"
          >
            <span>Direct PayPal</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80'
            : 'bg-white/90 backdrop-blur-sm border-b border-slate-200/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none py-2"
            aria-label="Sky Philanthropy Home"
          >
            <img
              src={ORG.logo}
              alt="Sky Philanthropy"
              className="h-14 sm:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active = link.isRoute && isUpdatesActive;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? 'bg-navy-900/10 text-navy-950 font-semibold'
                      : 'text-slate-700 hover:text-navy-900 hover:bg-slate-100/80'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/#contact"
              className="px-4 py-2.5 text-sm font-semibold text-navy-900 hover:text-navy-700 transition-colors"
            >
              Get Involved
            </Link>
            <Link
              to="/#donate"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 shadow-sm hover:shadow transition-all"
            >
              <Heart className="w-4 h-4 text-gold-400 fill-gold-400" />
              <span>Donate Now</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/#donate"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-navy-900 text-white text-xs font-semibold"
            >
              <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
              <span>Donate</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-1 shadow-lg">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-lg text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-navy-900"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={ORG.paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gold-400 text-navy-950 font-bold text-sm"
              >
                <Heart className="w-4 h-4 fill-navy-950" />
                <span>Donate via PayPal</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
