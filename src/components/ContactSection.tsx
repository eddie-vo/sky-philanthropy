import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Facebook, Youtube } from 'lucide-react';
import { ORG, FOUNDERS } from '../data/siteData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Volunteer Opportunities');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-alabaster scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Unified Contact Directory */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-700 mb-3">
                Get Involved &amp; Contact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-950 leading-tight mb-4">
                Connect with Sky Philanthropy.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                Whether you would like to volunteer, coordinate an aid shipment, sponsor the
                Boston Annual Ukrainian Festival, or arrange a corporate matching gift, our
                team is here to help.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-parchment flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-navy-900" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Mailing Address
                    </div>
                    <div className="text-sm font-semibold text-navy-950 mt-0.5">
                      {ORG.addressLine1}, {ORG.addressLine2}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-parchment flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-navy-900" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5">
                      {ORG.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="text-sm font-semibold text-navy-950 hover:text-navy-700 transition-colors"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-parchment flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-navy-900" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Direct Email Contacts
                    </div>
                    <div className="mt-1 space-y-1 text-sm">
                      <div>
                        <span className="text-slate-500">General &amp; PayPal: </span>
                        <a
                          href={`mailto:${ORG.paypalEmail}`}
                          className="font-semibold text-navy-950 hover:text-navy-700 break-all"
                        >
                          {ORG.paypalEmail}
                        </a>
                      </div>
                      {FOUNDERS.map((founder) => (
                        <div key={founder.id}>
                          <span className="text-slate-500">{founder.name}: </span>
                          <a
                            href={`mailto:${founder.email}`}
                            className="font-semibold text-navy-950 hover:text-navy-700 break-all"
                          >
                            {founder.email}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-8">
              <a
                href={ORG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 text-sm font-semibold text-navy-900 hover:border-navy-700/40 transition-colors"
              >
                <Facebook className="w-4 h-4 text-navy-800" />
                <span>Facebook</span>
              </a>
              <a
                href={ORG.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 text-sm font-semibold text-navy-900 hover:border-navy-700/40 transition-colors"
              >
                <Youtube className="w-4 h-4 text-navy-800" />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Inquiry & Volunteer Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-7 sm:p-10 shadow-editorial border border-slate-200/90">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-navy-950 mb-3">
                    Thank you, {name || 'Friend'}!
                  </h3>
                  <p className="text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                    Your inquiry regarding <strong>{topic}</strong> has been prepared. You can
                    also email us directly at{' '}
                    <a
                      href={`mailto:${ORG.paypalEmail}?subject=${encodeURIComponent(
                        `[Sky Philanthropy] ${topic} — ${name}`
                      )}&body=${encodeURIComponent(message)}`}
                      className="font-semibold text-navy-800 underline"
                    >
                      {ORG.paypalEmail}
                    </a>{' '}
                    for an immediate response.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-6 py-2.5 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950">
                      Send Us a Message
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Tell us how you’d like to get involved or ask a question about our
                      programs.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-alabaster text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-alabaster text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      How Would You Like to Connect?
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-alabaster text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 focus:bg-white transition-all"
                    >
                      <option>Volunteer Opportunities</option>
                      <option>Humanitarian &amp; Medical Aid Donations</option>
                      <option>Festival Sponsorship &amp; Partnerships</option>
                      <option>Corporate Matching &amp; Grants</option>
                      <option>Media &amp; General Inquiries</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share how you would like to support or collaborate with Sky Philanthropy..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-alabaster text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm shadow-sm transition-all"
                  >
                    <Send className="w-4 h-4 text-gold-400" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
