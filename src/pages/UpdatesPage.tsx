import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Camera,
  ArrowRight,
  Search,
  Heart,
  Sparkles,
} from 'lucide-react';
import { fetchAllUpdates } from '../lib/sanity';
import { UPDATE_CATEGORIES, type UpdateCategory, type UpdatePost } from '../types/updates';
import { UPDATES_ARCHIVE } from '../data/updatesArchive';

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso));
}

export function UpdatesPage() {
  const [updates, setUpdates] = useState<UpdatePost[]>(UPDATES_ARCHIVE);
  const [loading, setLoading] = useState(true);
  const [sanityConnected, setSanityConnected] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'All' | UpdateCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0 });
    let active = true;
    fetchAllUpdates().then((res) => {
      if (!active) return;
      setUpdates(res.updates);
      setSanityConnected(res.sanityConnected);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return updates.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        (post.location?.toLowerCase().includes(q) ?? false) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [updates, selectedCategory, searchQuery]);

  const featuredPost =
    selectedCategory === 'All' && !searchQuery.trim()
      ? filtered.find((p) => p.featured) ?? filtered[0]
      : null;

  const gridPosts = featuredPost
    ? filtered.filter((p) => p.id !== featuredPost.id)
    : filtered;

  return (
    <div className="bg-alabaster min-h-screen">
      {/* Editorial Hero Header */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        <div className="absolute inset-0 hero-grain pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-gold-300 text-xs font-semibold mb-5">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>
                Field Dispatches &amp; Photo Updates
                {sanityConnected ? ' · Live Sanity CMS' : ''}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white leading-tight mb-4">
              Updates from the Ground
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Follow our latest aid deliveries, vehicles procured, medical shipments,
              official gratitude letters, and community events across Greater Boston and
              Ukraine.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Search Bar */}
      <section className="sticky top-[132px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {(['All', ...UPDATE_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-parchment text-slate-700 hover:bg-slate-200/70 hover:text-navy-950'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search updates..."
              aria-label="Search updates"
              className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 bg-alabaster text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-navy-800 focus:bg-white transition-all"
            />
          </div>
        </div>
      </section>

      {/* Main Feed Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {loading && updates.length === 0 ? (
          <div className="py-20 text-center text-slate-500">Loading updates...</div>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-navy-950 mb-2">
              No matching updates found
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Try selecting another category or clearing your search filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-full bg-navy-900 text-white text-sm font-semibold"
            >
              Show All Updates
            </button>
          </div>
        ) : (
          <>
            {/* Featured Update Spotlight */}
            {featuredPost && (
              <Link
                to={`/updates/${featuredPost.slug}`}
                className="group block rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-editorial hover:border-navy-700/30 transition-all mb-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-navy-950 overflow-hidden">
                    <img
                      src={featuredPost.coverImage.url}
                      alt={featuredPost.coverImage.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-gold-400 text-navy-950 text-xs font-bold uppercase tracking-wider shadow">
                        Featured Update
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/80 backdrop-blur text-white text-xs font-semibold">
                        <Camera className="w-3.5 h-3.5 text-gold-400" />
                        <span>
                          {featuredPost.photos.length}{' '}
                          {featuredPost.photos.length === 1 ? 'Photo' : 'Photos'}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium mb-4">
                        <span className="px-2.5 py-1 rounded-full bg-parchment text-navy-900 font-semibold">
                          {featuredPost.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(featuredPost.publishedAt)}
                        </span>
                        {featuredPost.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {featuredPost.location}
                          </span>
                        )}
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950 leading-snug group-hover:text-navy-700 transition-colors mb-4">
                        {featuredPost.title}
                      </h2>

                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                        {featuredPost.summary}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 group-hover:text-navy-700">
                      <span>Read Update &amp; View Photos</span>
                      <ArrowRight className="w-4 h-4 text-gold-600 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Updates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {gridPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/updates/${post.slug}`}
                  className="group rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-card hover:shadow-editorial hover:border-navy-700/30 transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img
                      src={post.coverImage.url}
                      alt={post.coverImage.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur text-navy-950 text-[11px] font-bold shadow-sm">
                        {post.category}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-navy-950/80 backdrop-blur text-white text-[11px] font-semibold">
                        <Camera className="w-3 h-3 text-gold-400" />
                        <span>
                          {post.photos.length}{' '}
                          {post.photos.length === 1 ? 'Photo' : 'Photos'}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(post.publishedAt)}
                        </span>
                        {post.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {post.location}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-navy-950 leading-snug group-hover:text-navy-700 transition-colors mb-2.5">
                        {post.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-5">
                        {post.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900">
                      <span>View Story</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-600 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Bottom Support Callout */}
        <div className="mt-16 rounded-3xl bg-navy-900 text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-2">
              Help fund our next humanitarian delivery.
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Every tax-deductible donation directly powers vehicles, emergency medical
              kits, and relief for children in Ukraine.
            </p>
          </div>
          <Link
            to="/#donate"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold-400 hover:bg-gold-300 text-navy-950 font-bold text-sm shrink-0 transition-colors"
          >
            <Heart className="w-4 h-4 fill-navy-950" />
            <span>Donate Now</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
