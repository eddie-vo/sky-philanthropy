import type { PortableTextBlock } from '@portabletext/types';

export type UpdateCategory =
  | 'Field Delivery'
  | 'Medical Aid'
  | "Children's Relief"
  | 'Vehicles & Equipment'
  | 'Community & Festival'
  | 'Gratitude & Proof';

export const UPDATE_CATEGORIES: UpdateCategory[] = [
  'Field Delivery',
  'Medical Aid',
  "Children's Relief",
  'Vehicles & Equipment',
  'Community & Festival',
  'Gratitude & Proof',
];

export interface UpdatePhoto {
  url: string;
  alt: string;
  caption?: string;
}

export interface UpdatePost {
  id: string;
  slug: string;
  title: string;
  publishedAt: string;
  category: UpdateCategory;
  location?: string;
  featured?: boolean;
  summary: string;
  coverImage: UpdatePhoto;
  photos: UpdatePhoto[];
  /** Plain paragraphs for local archive entries */
  paragraphs?: string[];
  /** Portable Text blocks when loaded from Sanity CMS */
  body?: PortableTextBlock[];
  /** Source indicator */
  source: 'sanity' | 'archive';
}
