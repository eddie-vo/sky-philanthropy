import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ExternalLink, FileCheck2, Camera, Youtube, X, ZoomIn, ArrowRight } from 'lucide-react';
import {
  ORG,
  VIDEO_STORIES,
  GALLERY_PHOTOS,
  GRATITUDE_LETTERS,
} from '../data/siteData';

interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
}

export function StoriesAndGratitude() {
  const [activeTab, setActiveTab] = useState<'gallery' | 'letters' | 'videos'>('letters');
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  return (
    <section id="stories" className="py-20 lg:py-28 bg-white border-t border-slate-200/80 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-700 mb-3">
              Accountability &amp; Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-950 leading-tight mb-4">
              Verified impact from the field.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-4">
              See the official letters of gratitude from Ukrainian hospitals and children’s
              rehabilitation centers, photos from our relief deliveries and festival, and
              community video reports.
            </p>
            <Link
              to="/updates"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-navy-700 underline decoration-gold-500 underline-offset-4"
            >
              <span>Browse All Field Updates &amp; Photo Dispatches</span>
              <ArrowRight className="w-4 h-4 text-gold-600" />
            </Link>
          </div>

          {/* Interactive Tabs */}
          <div
            className="inline-flex flex-wrap sm:flex-nowrap p-1.5 rounded-2xl sm:rounded-full bg-parchment border border-slate-200/80 self-start lg:self-auto shrink-0"
            role="tablist"
            aria-label="Stories and proof categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'letters'}
              onClick={() => setActiveTab('letters')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === 'letters'
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-700 hover:text-navy-950'
              }`}
            >
              <FileCheck2 className="w-4 h-4 shrink-0" />
              <span>Gratitude Letters</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'gallery'}
              onClick={() => setActiveTab('gallery')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === 'gallery'
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-700 hover:text-navy-950'
              }`}
            >
              <Camera className="w-4 h-4 shrink-0" />
              <span>Photo Gallery</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'videos'}
              onClick={() => setActiveTab('videos')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === 'videos'
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-700 hover:text-navy-950'
              }`}
            >
              <Youtube className="w-4 h-4 shrink-0" />
              <span>Videos</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Official Letters of Gratitude */}
        {activeTab === 'letters' && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {GRATITUDE_LETTERS.map((letter) => (
                <button
                  key={letter.src}
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: letter.src,
                      title: letter.title,
                      subtitle: letter.subtitle,
                    })
                  }
                  className="group text-left rounded-2xl overflow-hidden bg-alabaster border border-slate-200/90 hover:border-navy-700/40 shadow-card hover:shadow-editorial transition-all flex flex-col"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100">
                    <img
                      src={letter.src}
                      alt={letter.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-navy-950 text-xs font-semibold shadow">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Inspect Letter</span>
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <h3 className="font-semibold text-sm text-navy-950 leading-snug mb-1">
                      {letter.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-snug">{letter.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Field & Event Photo Gallery */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_PHOTOS.map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() =>
                  setLightbox({
                    src: photo.src,
                    title: photo.caption,
                  })
                }
                className="group text-left rounded-2xl overflow-hidden bg-alabaster border border-slate-200/90 shadow-card hover:shadow-editorial transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent flex items-end p-5">
                    <p className="text-sm font-medium text-white leading-snug">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Tab 3: Video Stories */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEO_STORIES.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl overflow-hidden bg-navy-950 border border-slate-200 shadow-card hover:shadow-editorial transition-all flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-gold-400 text-navy-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-navy-950 ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="p-5 bg-white flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-navy-700 mb-1">
                      {video.subtitle}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-navy-950 group-hover:text-navy-700 transition-colors">
                      {video.title}
                    </h3>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-800">
                    <span>Watch on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </a>
            ))}

            {/* Channel CTA Card */}
            <a
              href={ORG.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl p-7 bg-navy-900 text-white flex flex-col justify-between hover:bg-navy-800 transition-colors"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                  <Youtube className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3">
                  Explore Our Full Video Archive
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Watch festival concerts, humanitarian shipment updates, and community
                  interviews on the Europeans Worldwide YouTube channel.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-400">
                <span>Visit @EuropeansWorldwide</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </a>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-200">
              <div>
                <h3 className="font-semibold text-navy-950 text-sm sm:text-base">
                  {lightbox.title}
                </h3>
                {lightbox.subtitle && (
                  <p className="text-xs text-slate-500">{lightbox.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-100 flex items-center justify-center p-4 max-h-[78vh] overflow-auto">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg shadow"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
