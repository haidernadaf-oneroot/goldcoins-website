export interface Room {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  sizeSqft: number | '__PENDING__' | null;
  maxOccupancy: number;
  bedConfiguration: string;
  view: string;
  fromPriceINR: number | '__PENDING__' | null;
  amenities: { group: string; items: string[] }[];
  inclusions: string[];
  images: { src: string; alt: string }[];
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
}

export interface DayOutPackage {
  slug: string;
  name: string;
  tier: 1 | 2 | 3;
  pricePerAdultINR: number | '__PENDING__';
  pricePerChildINR: number | '__PENDING__';
  gstIncluded: boolean;
  childAgeBand: string;
  headline: string;
  inclusions: string[];
  extras: string[];
  minGroupSize: number;
}

export interface LocationPage {
  slug: string;
  areaName: string;
  displayName: string;
  distanceKm: number | '__PENDING__';
  driveTimeMinutes: number | '__PENDING__';
  driveTimePeakMinutes: number | '__PENDING__';
  route: string;
  landmarks: string[];
  audience: 'corporate' | 'family' | 'mixed';
  /** Minimum 150 words. Must be unique across all locations — the gate enforces this. */
  intro: string;
  whySuits: string;
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
}

export interface Testimonial {
  quote: string;
  authorName: string;
  occasion: string;
  date: string;
  sourcePlatform: string;
  rating: number;
}

export interface Faq { q: string; a: string; category: string; }

export interface Activity {
  name: string;
  category: 'water' | 'outdoor' | 'indoor' | 'kids' | 'adventure';
  included: boolean;
  extraCostINR?: number | '__PENDING__';
  note?: string;
}
