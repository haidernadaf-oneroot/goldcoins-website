/**
 * Room tariff, per night, in INR. Excludes GST.
 *
 * SOURCE: ROOM TARIFF.docx supplied by management, 18 August 2026.
 * ⚠️ Two other tariff cards were also supplied and they disagree with this one.
 *    Management has been asked to confirm which is live. See
 *    05-Conflicts-and-Open-Questions.md.
 *
 * Note: the tariff prints EP and CP at the SAME price, i.e. breakfast is
 * effectively included at the base rate. That is reproduced faithfully here.
 * The same rate applies to single or double occupancy.
 */
import type { MealPlan } from '@config/site';

export interface RoomRate {
  roomSlug: string;
  /** Plans that share a price are grouped, e.g. ['EP','CP'] */
  plans: { codes: MealPlan['code'][]; priceINR: number | null }[];
  extraBedINR?: { codes: MealPlan['code'][]; priceINR: number }[];
  childINR?: { codes: MealPlan['code'][]; priceINR: number }[];
  note?: string;
}

export const ROOM_RATES: RoomRate[] = [
  // ✅ CP (room + breakfast) rates confirmed by management, 19 Aug 2026.
  //    MAP/AP rates as quoted by the sales team in Aug 2026 and on the tariff document.
  //    All rates per room per night for two guests, exclusive of 5% GST.
  {
    roomSlug: 'aqua-room',
    plans: [{ codes: ['CP'], priceINR: null /* HIDDEN, was 3999 */ }],
    note: 'Per room per night for two guests. Meal-plan upgrades priced on enquiry.',
  },
  {
    roomSlug: 'heritage-cottage',
    plans: [
      { codes: ['CP'],  priceINR: null /* HIDDEN, was 4999 */ },
      { codes: ['MAP'], priceINR: null /* HIDDEN, was 6499 */ },
      { codes: ['AP'],  priceINR: null /* HIDDEN, was 8499 */ },
    ],
    note: 'Per room per night for two guests.',
  },
  {
    roomSlug: 'suite-room',
    plans: [
      { codes: ['CP'],  priceINR: null /* HIDDEN, was 6999 */ },
      { codes: ['MAP'], priceINR: null /* HIDDEN, was 8999 */ },
      { codes: ['AP'],  priceINR: null /* HIDDEN, was 10999 */ },
    ],
    note: 'Per room per night for two guests.',
  },
  { roomSlug: 'suite-room-with-private-pool', plans: [{ codes: ['CP'], priceINR: null }],
    note: 'Price on request — ask on WhatsApp and the team will quote for your dates.' },
  { roomSlug: 'sky-room', plans: [{ codes: ['CP'], priceINR: null }],
    note: 'Price on request — ask on WhatsApp and the team will quote for your dates.' },
  { roomSlug: 'camping-room', plans: [{ codes: ['EP'], priceINR: null }],
    note: 'Still offered; price on request.' },
];

export const rateFor = (slug: string) => ROOM_RATES.find((r) => r.roomSlug === slug);

/** Children below 5 stay free. The child rate covers ages 6 to 10 and
 *  includes the extra bed and food. */
export const CHILD_POLICY = {
  freeUnder: 5,
  chargeableFrom: 6,
  chargeableTo: 10,
  note: 'Children below 5 stay free. Children aged 6 to 10 are chargeable; extra beds and child rates are confirmed on enquiry.',
} as const;
