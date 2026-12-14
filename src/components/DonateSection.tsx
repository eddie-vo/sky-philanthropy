import { useState } from 'react';
import {
  Heart,
  ExternalLink,
  Copy,
  Check,
  Mail,
  Building2,
  ShieldCheck,
  QrCode,
} from 'lucide-react';
import { ORG, DONATION_TIERS } from '../data/siteData';

export function DonateSection() {
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [copiedField, setCopiedField] = useState<'ein' | 'email' | null>(null);

  const selectedTier =
    DONATION_TIERS.find((t) => t.amount === selectedAmount) ?? DONATION_TIERS[1];

  const handleCopy = async (value: string, field: 'ein' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API fallback ignored gracefully
    }
  };

  return (
    <section id="donate" className="py-20 lg:py-28 bg-alabaster scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-700 mb-3">
            Make a Tax-Deductible Gift
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-950 leading-tight mb-4">
            Every contribution saves lives and sustains hope.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Sky Philanthropy is a registered 501(c)(3) nonprofit organization (Tax ID:{' '}
            <span className="font-mono font-semibold text-navy-900">{ORG.ein}</span>).
            Choose an online gift via PayPal, scan our QR code, or mail a check.
          </p>
        </div>

        {/* Two-Column Giving Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Online Giving Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 shadow-editorial border border-slate-200/90 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950">
                    Give Online via PayPal
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Fast, secure, and 100% tax-deductible
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>501(c)(3) Verified</span>
                </span>
              </div>

              {/* Suggested Impact Amounts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {DONATION_TIERS.map((tier) => {
                  const active = selectedAmount === tier.amount;
                  return (
                    <button
                      key={tier.amount}
                      type="button"
                      onClick={() => setSelectedAmount(tier.amount)}
                      className={`py-3.5 px-4 rounded-xl font-bold text-lg tabular-nums transition-all border ${
                        active
                          ? 'bg-navy-900 text-white border-navy-900 shadow-md'
                          : 'bg-alabaster text-navy-950 border-slate-200 hover:border-navy-700/40'
                      }`}
                    >
                      ${tier.amount}
                    </button>
                  );
                })}
              </div>

              {/* Selected Tier Impact Description */}
              <div className="rounded-2xl bg-parchment/80 border border-gold-500/25 p-5 mb-7">
                <div className="text-xs font-bold uppercase tracking-wider text-navy-800 mb-1">
                  Your ${selectedTier.amount} Impact — {selectedTier.title}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedTier.impact}
                </p>
              </div>

              {/* Primary PayPal CTA */}
              <a
                href={ORG.paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold-400 hover:bg-gold-300 text-navy-950 font-bold text-base shadow-lg shadow-gold-500/15 transition-all hover:-translate-y-0.5"
              >
                <Heart className="w-5 h-5 fill-navy-950" />
                <span>Donate ${selectedAmount} via PayPal</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <p className="text-xs text-center text-slate-500 mt-3">
                You can enter any custom amount or set up a recurring monthly gift on our
                official PayPal Giving page.
              </p>
            </div>

            {/* Quick Copy Institutional Credentials */}
            <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-alabaster border border-slate-200/80">
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    PayPal Account Email
                  </div>
                  <div className="text-sm font-semibold text-navy-950 truncate">
                    {ORG.paypalEmail}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(ORG.paypalEmail, 'email')}
                  className="p-2 rounded-lg text-slate-500 hover:text-navy-900 hover:bg-slate-200/60 transition-colors shrink-0"
                  aria-label="Copy PayPal email"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-alabaster border border-slate-200/80">
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    501(c)(3) Tax ID (EIN)
                  </div>
                  <div className="text-sm font-mono font-semibold text-navy-950">
                    {ORG.ein}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(ORG.ein, 'ein')}
                  className="p-2 rounded-lg text-slate-500 hover:text-navy-900 hover:bg-slate-200/60 transition-colors shrink-0"
                  aria-label="Copy Tax ID"
                >
                  {copiedField === 'ein' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Mail a Check & Scan QR Card */}
          <div className="lg:col-span-5 bg-navy-900 text-white rounded-3xl p-7 sm:p-9 shadow-editorial flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Building2 className="w-4 h-4" />
                <span>Check &amp; Mobile Giving</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-white mb-4">
                Prefer to donate by check or mobile scan?
              </h3>

              {/* Check Mailing Box */}
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 mb-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                  <Mail className="w-4 h-4" />
                  <span>Checks Payable To: Sky Philanthropy</span>
                </div>
                <address className="not-italic text-sm text-slate-200 leading-relaxed">
                  Sky Philanthropy
                  <br />
                  {ORG.addressLine1}
                  <br />
                  {ORG.addressLine2}
                </address>
              </div>
            </div>

            {/* Cleanly Framed QR Code */}
            <div className="rounded-2xl bg-white p-5 text-navy-950 flex items-center gap-5">
              <img
                src={ORG.qrCodeImage}
                alt="QR code to donate to Sky Philanthropy via PayPal"
                className="w-28 sm:w-32 h-auto rounded-lg shrink-0 border border-slate-200"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-700 mb-1">
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Scan to Give</span>
                </div>
                <p className="text-sm font-semibold text-navy-950 mb-1">
                  Support Ukraine Directly
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Point your phone’s camera at the QR code to open our verified PayPal
                  donation portal immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
