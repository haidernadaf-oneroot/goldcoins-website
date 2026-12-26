import type { DayOutPackage } from './types';

/**
 * ✅ UPDATED 7 Dec 2026 from the management "Corporate Packages" flyer.
 * All prices exclusive of GST. Two tiers live. No minimum group size. Prices are
 * the same on weekdays and weekends. Timing 9:00 AM – 6:00 PM.
 *
 * Both packages include welcome drink, buffet lunch and hi-tea. Buffet
 * breakfast is an add-on at ₹349 + GST per person (BREAKFAST_ADDON_INR).
 *
 * Tier 3, Corporate Day Out (₹1,999, breakfast included), is not on the
 * flyer and is commented out at the bottom of PACKAGES. To bring it back,
 * uncomment it and restore the three-tier copy: "Three tiers" headings and
 * md:grid-cols-3 grids, the ₹1,999 priceRange in Schema.astro, and the
 * Corporate Day Out mentions in faqs.ts, activities.ts and llms.txt.
 *
 * Children: below 5 years complimentary; 5 years and above chargeable.
 * The child rate is confirmed on enquiry, so no number is published here.
 * Rain dance session: 3:30 – 4:00 PM.
 */
export const BREAKFAST_ADDON_INR = 349;

const CHILD_BAND = 'children below 5 years are complimentary; 5 and above are chargeable';
const BREAKFAST_EXTRA = `Buffet breakfast at ₹${BREAKFAST_ADDON_INR} + GST per person`;

/** Shared by every tier. Order matters: the comparison table on
 *  /day-outing/packages-and-prices/ builds its rows from it. */
const BASE_INCLUSIONS = [
  'Welcome drink on arrival',
  'Buffet lunch, veg and non-veg',
  'Evening hi-tea with snacks',
  'Swimming pool access',
  'Rain dance session (3:30 – 4:00 PM)',
  'Cricket, football and basketball',
];
// Removed from both packages on request, 7 Dec 2026: badminton and lawn
// tennis, indoor badminton, table tennis/chess/carrom, tug of war, free parking.

const ADVENTURE_INCLUSIONS = [
  '20 rope activities',
  'Zipline',
  'Sky cycling',
  'Wall climbing',
];

export const PACKAGES: DayOutPackage[] = [
  {
    slug: 'premium',
    name: 'Premium Package',
    tier: 1,
    pricePerAdultINR: 1499,
    pricePerChildINR: '__PENDING__',
    gstIncluded: false,
    childAgeBand: CHILD_BAND,
    headline: 'The full day: lunch, hi-tea, the pool, rain dance and outdoor games.',
    inclusions: [...BASE_INCLUSIONS],
    extras: [BREAKFAST_EXTRA],
    minGroupSize: 1,
  },
  {
    slug: 'adventure-retreat',
    name: 'Adventure Retreat',
    tier: 2,
    pricePerAdultINR: 1799,
    pricePerChildINR: '__PENDING__',
    gstIncluded: false,
    childAgeBand: CHILD_BAND,
    headline: 'Everything in Premium, plus the adventure zone.',
    inclusions: [...BASE_INCLUSIONS, ...ADVENTURE_INCLUSIONS],
    extras: [BREAKFAST_EXTRA],
    minGroupSize: 1,
  },
  // Tier 3 — hidden 7 Dec 2026 (not on the current flyer). See note above.
  // {
  //   slug: 'corporate',
  //   name: 'Corporate Day Out',
  //   tier: 3,
  //   pricePerAdultINR: 1999,
  //   pricePerChildINR: '__PENDING__',
  //   gstIncluded: false,
  //   childAgeBand: CHILD_BAND,
  //   headline: 'Everything in Adventure, plus buffet breakfast.',
  //   inclusions: [...BASE_INCLUSIONS, ...ADVENTURE_INCLUSIONS, 'Buffet breakfast'],
  //   extras: [],
  //   minGroupSize: 1,
  // },
];
