import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Camera, ArrowRight, Newspaper } from 'lucide-react';
import { fetchAllUpdates } from '../lib/sanity';
import { UPDATES_ARCHIVE } from '../data/updatesArchive';
import type { UpdatePost } from '../types/updates';

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso));
}

export function LatestUpdateSection() {
  const [latest, setLatest] = useState<UpdatePost>(UPDATES_ARCHIVE[0]);

  useEffect(() => {
    let active = true;
    fetchAllUpdates().then(({ updates }) => {
      if (!active || updates.length === 0) return;
      // Pinned ("featured") posts take priority; otherwise fall back to newest by publishedAt
      const sorted = [...updates].sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      });
      setLatest(sorted[0]);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-parchment/60 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-navy-700 mb-2">
              <Newspaper className="w-4 h-4 text-gold-600" />
              <span>{latest.featured ? 'Featured Update' : 'Latest Update'}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-950 leading-tight">
              Recent dispatch from our team.
            </h2>
          </div>

          <Link
            to="/updates"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-navy-700 underline decoration-gold-500 underline-offset-4 self-start sm:self-auto"
          >
            <span>See all updates</span>
            <ArrowRight className="w-4 h-4 text-gold-600" />
          </Link>
        </div>

        {/* Spotlight Card */}
        <div className="rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Cover Photo */}
            <Link
              to={`/updates/${latest.slug}`}
              className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-navy-950 overflow-hidden group block"
            >
              <img
                src={latest.coverImage.url}
                alt={latest.coverImage.alt}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-gold-400 text-navy-950 text-xs font-bold uppercase tracking-wider shadow">
                  {latest.category}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/80 backdrop-blur text-white text-xs font-semibold">
                  <Camera className="w-3.5 h-3.5 text-gold-400" />
                  <span>
                    {latest.photos.length} {latest.photos.length === 1 ? 'Photo' : 'Photos'}
                  </span>
                </span>
              </div>
            </Link>

            {/* Content & Dual CTA Buttons */}
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-navy-700" />
                    {formatDate(latest.publishedAt)}
                  </span>
                  {latest.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-navy-700" />
                      {latest.location}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950 leading-snug mb-4">
                  <Link
                    to={`/updates/${latest.slug}`}
                    className="hover:text-navy-700 transition-colors"
                  >
                    {latest.title}
                  </Link>
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
                  {latest.summary}
                </p>

                {/* Mini Photo Preview Strip (if multiple photos) */}
                {latest.photos.length > 1 && (
                  <div className="flex items-center gap-2.5 mb-8">
                    {latest.photos.slice(0, 4).map((photo, i) => (
                      <Link
                        key={`${photo.url}-${i}`}
                        to={`/updates/${latest.slug}`}
                        className="w-16 h-12 rounded-lg overflow-hidden border border-slate-200 hover:border-navy-700 transition-colors shrink-0"
                      >
                        <img
                          src={photo.url}
                          alt={photo.alt}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    ))}
                    {latest.photos.length > 4 && (
                      <Link
                        to={`/updates/${latest.slug}`}
                        className="w-16 h-12 rounded-lg bg-parchment border border-slate-200 flex items-center justify-center text-xs font-bold text-navy-900 hover:bg-slate-200/70 transition-colors shrink-0"
                      >
                        +{latest.photos.length - 4}
                      </Link>
                    )}
                  </div>
                )}
              </div>

              {/* Dual Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-slate-100">
                <Link
                  to={`/updates/${latest.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold shadow-sm transition-all"
                >
                  <span>Read Full Post</span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </Link>
                <Link
                  to="/updates"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-parchment hover:bg-slate-200/80 text-navy-950 border border-slate-200 text-sm font-semibold transition-all"
                >
                  <span>View All Updates</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
