import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PortableText } from '@portabletext/react';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
} from 'lucide-react';
import { fetchUpdateBySlug } from '../lib/sanity';
import type { UpdatePost } from '../types/updates';

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso));
}

export function UpdateDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<UpdatePost | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    let active = true;
    if (!slug) {
      setLoading(false);
      return;
    }
    fetchUpdateBySlug(slug).then((found) => {
      if (!active) return;
      setPost(found);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-alabaster text-slate-500">
        Loading update...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-alabaster px-4 text-center">
        <h1 className="font-serif text-3xl font-semibold text-navy-950 mb-3">
          Update not found
        </h1>
        <p className="text-slate-600 mb-6">
          This update may have been moved or removed.
        </p>
        <Link
          to="/updates"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Updates</span>
        </Link>
      </div>
    );
  }

  const photos = post.photos.length > 0 ? post.photos : [post.coverImage];

  return (
    <article className="bg-alabaster min-h-screen pb-20">
      {/* Top Breadcrumb & Title Header */}
      <div className="bg-navy-950 text-white pt-10 pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/updates"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold-300 hover:text-gold-200 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Updates</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mb-4">
            <span className="px-3 py-1 rounded-full bg-gold-400 text-navy-950 font-bold">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold-400" />
              {formatDate(post.publishedAt)}
            </span>
            {post.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                {post.location}
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {post.summary}
          </p>
        </div>
      </div>

      {/* Cover Photo + Story Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="rounded-2xl overflow-hidden shadow-editorial border border-slate-200 bg-white mb-10">
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="block w-full text-left group"
          >
            <img
              src={post.coverImage.url}
              alt={post.coverImage.alt}
              className="w-full max-h-[520px] object-cover group-hover:opacity-95 transition-opacity"
            />
            {post.coverImage.caption && (
              <div className="px-6 py-3.5 bg-white border-t border-slate-100 text-xs sm:text-sm text-slate-600">
                {post.coverImage.caption}
              </div>
            )}
          </button>
        </div>

        {/* Rich Story Text */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-10 shadow-card mb-12 space-y-5 text-slate-700 text-base leading-relaxed">
          {post.body && post.body.length > 0 ? (
            <PortableText value={post.body} />
          ) : (
            (post.paragraphs ?? []).map((p, i) => <p key={i}>{p}</p>)
          )}
        </div>

        {/* Multi-Photo Gallery Section */}
        <section className="mb-14">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-700 mb-1">
                <Camera className="w-4 h-4 text-gold-600" />
                <span>Photo Gallery ({photos.length})</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950">
                Photos from This Update
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {photos.map((photo, idx) => (
              <button
                key={`${photo.url}-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group text-left rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-card hover:shadow-editorial transition-all flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                {photo.caption && (
                  <div className="p-4 text-xs sm:text-sm text-slate-600 leading-snug">
                    {photo.caption}
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="rounded-2xl bg-navy-900 text-white p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-serif text-2xl font-semibold mb-1">
              Stand with Sky Philanthropy
            </h3>
            <p className="text-sm text-slate-300">
              100% tax-deductible 501(c)(3) humanitarian support.
            </p>
          </div>
          <Link
            to="/#donate"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold-400 hover:bg-gold-300 text-navy-950 font-bold text-sm shrink-0"
          >
            <Heart className="w-4 h-4 fill-navy-950" />
            <span>Donate Now</span>
          </Link>
        </div>
      </div>

      {/* Interactive Multi-Photo Lightbox */}
      {lightboxIdx !== null && photos[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200">
              <div className="text-sm font-semibold text-navy-950">
                Photo {lightboxIdx + 1} of {photos.length}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-slate-950 flex items-center justify-center p-4 min-h-[320px] max-h-[75vh]">
              <img
                src={photos[lightboxIdx].url}
                alt={photos[lightboxIdx].alt}
                className="max-h-[68vh] w-auto object-contain rounded"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-navy-950 shadow-lg"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-navy-950 shadow-lg"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {photos[lightboxIdx].caption && (
              <div className="px-6 py-3.5 bg-white text-sm text-slate-700 border-t border-slate-200">
                {photos[lightboxIdx].caption}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
