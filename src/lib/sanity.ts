import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { PortableTextBlock } from '@portabletext/types';
import { UPDATES_ARCHIVE } from '../data/updatesArchive';
import type { UpdateCategory, UpdatePhoto, UpdatePost } from '../types/updates';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.VITE_SANITY_DATASET as string | undefined) || 'production';
const apiVersion = (import.meta.env.VITE_SANITY_API_VERSION as string | undefined) || '2026-12-01';

export const isSanityConfigured = Boolean(projectId && projectId.trim().length > 0);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: projectId!.trim(),
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlFor(source: unknown): string {
  if (!builder || !source) return '';
  return builder.image(source as Parameters<typeof builder.image>[0]).auto('format').quality(85).url();
}

interface RawSanityImage {
  asset?: { _ref?: string; url?: string };
  alt?: string;
  caption?: string;
}

interface RawSanityUpdate {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  category?: UpdateCategory;
  location?: string;
  featured?: boolean;
  summary?: string;
  coverImage?: RawSanityImage;
  photos?: RawSanityImage[];
  body?: PortableTextBlock[];
}

const UPDATES_QUERY = `*[_type == "updatePost"] | order(featured desc, publishedAt desc) {
  _id,
  title,
  slug,
  publishedAt,
  category,
  location,
  featured,
  summary,
  coverImage {
    asset,
    alt,
    caption
  },
  photos[] {
    asset,
    alt,
    caption
  },
  body
}`;

function mapSanityImage(img: RawSanityImage | undefined, fallbackAlt: string): UpdatePhoto | null {
  if (!img?.asset) return null;
  const resolvedUrl = img.asset.url || urlFor(img);
  if (!resolvedUrl) return null;
  return {
    url: resolvedUrl,
    alt: img.alt || fallbackAlt,
    caption: img.caption,
  };
}

function mapSanityPost(raw: RawSanityUpdate): UpdatePost {
  const cover = mapSanityImage(raw.coverImage, raw.title) ?? {
    url: '/images/hero-volunteers.jpg',
    alt: raw.title,
  };

  const gallery = (raw.photos ?? [])
    .map((p, i) => mapSanityImage(p, `${raw.title} — photo ${i + 1}`))
    .filter((p): p is UpdatePhoto => p !== null);

  return {
    id: raw._id,
    slug: raw.slug?.current || raw._id,
    title: raw.title,
    publishedAt: raw.publishedAt || new Date().toISOString(),
    category: raw.category || 'Field Delivery',
    location: raw.location,
    featured: Boolean(raw.featured),
    summary: raw.summary || '',
    coverImage: cover,
    photos: gallery.length > 0 ? gallery : [cover],
    body: raw.body,
    source: 'sanity',
  };
}

/**
 * Fetches live updates from Sanity CMS (when configured) and merges them with the
 * curated local archive (deduplicated by slug) so the /updates page is never empty.
 */
export async function fetchAllUpdates(): Promise<{
  updates: UpdatePost[];
  sanityConnected: boolean;
}> {
  if (!sanityClient) {
    return { updates: UPDATES_ARCHIVE, sanityConnected: false };
  }

  try {
    const rawPosts = await sanityClient.fetch<RawSanityUpdate[]>(UPDATES_QUERY);
    const sanityPosts = (rawPosts ?? []).map(mapSanityPost);
    const sanitySlugs = new Set(sanityPosts.map((p) => p.slug));
    const remainingArchive = UPDATES_ARCHIVE.filter((p) => !sanitySlugs.has(p.slug));

    const merged = [...sanityPosts, ...remainingArchive].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });

    return { updates: merged, sanityConnected: true };
  } catch (err) {
    console.warn('Sanity fetch failed, falling back to local archive:', err);
    return { updates: UPDATES_ARCHIVE, sanityConnected: false };
  }
}

export async function fetchUpdateBySlug(slug: string): Promise<UpdatePost | null> {
  const { updates } = await fetchAllUpdates();
  return updates.find((u) => u.slug === slug) ?? null;
}
