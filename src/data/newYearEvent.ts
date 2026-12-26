/**
 * Amazonia 2027 — New Year's Eve. Poster artwork and the copy that describes
 * each one on /events/. Dates, times and booking numbers live in EVENT in
 * src/config/site.ts.
 *
 * Images are generated from the originals in public/new_year_event/ into
 * public/images/events/<slug>-<width>.webp plus <slug>-1200.jpg as a fallback.
 */

export interface Poster {
  slug: string;
  title: string;
  /** Format the artwork was made for. */
  format: 'Banner' | 'Story' | 'Feed';
  ratio: '2:1' | '9:16' | '4:5';
  width: number;
  height: number;
  /** Widths generated as WebP. */
  widths: number[];
  palette: string;
  description: string;
  /** What this artwork puts front and centre. */
  features: string[];
  bestFor: string;
  alt: string;
  /** Shown in the homepage popup, in this order. Banners rotate in the main
   *  stage; Story/Feed posters sit in the row beneath it. */
  popup?: number;
}

const ALL = [480, 800, 1200, 1440];
const BANNER = [800, 1280, 1920];

export const POSTERS: Poster[] = [
  {
    slug: 'nye-2027-hands-up-banner',
    title: 'Hands Up — Banner',
    format: 'Banner', ratio: '2:1', width: 21600, height: 10800, widths: BANNER,
    palette: 'Emerald stage lights and bokeh',
    description:
      'The Hands Up dancer at full banner width, with "New Year\'s Eve" running right across the bottom and every detail of the night arranged around her. Made for print at 6 × 3 ft, it is the one to hang at the gate.',
    features: ['"The Night" and "Unlimited" lists together', '31.12 · 8 PM onwards', 'The venue: Gold Coins Club & Resort, Electronic City'],
    bestFor: 'Print at 6 × 3 ft and wide screens',
    alt: "Amazonia 2027 New Year's Eve banner: a woman dancing with one hand raised under green stage lights, with the full line-up, 31.12, 8 PM onwards, at Gold Coins Club & Resort, Electronic City.",
    popup: 1,
  },
  {
    slug: 'nye-2027-red-carpet-banner',
    title: 'Red Carpet — Banner',
    format: 'Banner', ratio: '2:1', width: 10800, height: 5400, widths: BANNER,
    palette: 'Deep crimson with black sequins',
    description:
      'The Red Carpet look laid out wide: the Amazonia crest and the date on the left, the model in the centre, and the line-up, stay packages and venue on the right. Clean, editorial and readable from across a room.',
    features: ['Thursday 31st Dec · 8 PM onwards', 'Stay packages & poolside celebrations', 'Full line-up and "Unlimited" list'],
    bestFor: 'Print at 6 × 3 ft and event screens',
    alt: "Amazonia 2027 New Year's Eve banner in crimson: a model in a black sequinned blazer and sunglasses, Thursday 31 December, 8 PM onwards, at Gold Coins Club & Resort, Electronic City.",
    popup: 2,
  },
  {
    slug: 'nye-2027-selfie-crew-story',
    title: 'The Selfie Crew',
    format: 'Story', ratio: '9:16', width: 2160, height: 3840, widths: ALL,
    palette: 'Warm stage gold and smoky black',
    description:
      'A group of friends caught mid-cheer in front of the lit-up main stage, with the gold-and-jungle Amazonia 2027 crest above them. It is the poster that sells the feeling of the night: the people you come with, the noise and the lights.',
    features: ['Full line-up in one line', '31st December · 8 PM onwards', 'Stay packages & poolside celebrations', 'Ticket apps listed'],
    bestFor: 'Instagram and WhatsApp Status',
    alt: "Amazonia 2027 New Year's Eve poster: a group of friends taking a selfie in front of the lit stage at Gold Coins Club & Resort, Electronic City. 31 December, 8 PM onwards. Celebrity DJs, belly dancers, live dhol, fireworks and countdown.",
    popup: 1,
  },
  {
    slug: 'nye-2027-red-carpet-feed',
    title: 'Red Carpet',
    format: 'Feed', ratio: '4:5', width: 2160, height: 2700, widths: ALL,
    palette: 'Deep crimson with black sequins',
    description:
      'A model in a sequinned black blazer and dark glasses against a crimson backdrop, with a ghosted 2027 behind her. Clean and editorial, with every detail of the night set out in two columns either side of her.',
    features: ['Thursday 31st Dec · 8 PM onwards', '"The Night" and "Unlimited" lists side by side', 'One pass · 2 stages · unlimited experience'],
    bestFor: 'Instagram and Facebook feed',
    alt: "Amazonia 2027 New Year's Eve poster in crimson: a model in a black sequinned blazer and sunglasses. Thursday 31 December, 8 PM onwards, at Gold Coins Club & Resort, Electronic City.",
    popup: 2,
  },
  {
    slug: 'nye-2027-hands-up-feed',
    title: 'Hands Up',
    format: 'Feed', ratio: '4:5', width: 3072, height: 3840, widths: ALL,
    palette: 'Emerald stage lights and bokeh',
    description:
      'A dancer with one hand in the air under green stage lights, eyes closed, in the middle of the crowd. Bold stacked "New Year\'s Eve" type and the 31.12 date make it readable from across a room.',
    features: ['31.12 · 8 PM onwards', 'The venue: Gold Coins Club & Resort, Electronic City', 'Ticket enquiry numbers'],
    bestFor: 'Instagram feed and print flyers',
    alt: "Amazonia 2027 New Year's Eve poster: a woman dancing with one hand raised under green stage lights. 31.12, 8 PM onwards, Gold Coins Club & Resort, Electronic City.",
    popup: 3,
  },
  {
    slug: 'nye-2027-hands-up-story',
    title: 'Hands Up — Story',
    format: 'Story', ratio: '9:16', width: 2160, height: 3840, widths: ALL,
    palette: 'Emerald stage lights and bokeh',
    description:
      'The Hands Up artwork reworked for full-screen phones. "New Year\'s Eve" runs edge to edge down the lower half, with the full list of what is on tucked in at the top left.',
    features: ['4+ celebrity DJs, belly dancers, live dhol', 'Fireworks and countdown', 'Unlimited food & drinks, VIP zones, family areas'],
    bestFor: 'Instagram and WhatsApp Status',
    alt: "Amazonia 2027 New Year's Eve story poster: a woman dancing under green stage lights with the words New Year's Eve in large white type. 31.12, 8 PM onwards.",
  },
  {
    slug: 'nye-2027-red-carpet-story',
    title: 'Red Carpet — Story',
    format: 'Story', ratio: '9:16', width: 2160, height: 3840, widths: ALL,
    palette: 'Deep crimson with black sequins',
    description:
      'The Red Carpet look at full height, so the outfit reads head to toe. The extra space gives the line-up and the "Unlimited" list room to breathe either side of the model.',
    features: ['Thursday 31st Dec · 8 PM onwards', 'Stay packages & poolside celebrations', 'For more info: ticket numbers'],
    bestFor: 'Instagram and WhatsApp Status',
    alt: "Amazonia 2027 New Year's Eve story poster in crimson: a model in a black sequinned blazer, sheer tights and heels. Thursday 31 December, 8 PM onwards.",
  },
  {
    slug: 'nye-2027-golden-hour-story',
    title: 'Golden Hour',
    format: 'Story', ratio: '9:16', width: 2160, height: 3840, widths: ALL,
    palette: 'Burnished gold and bronze',
    description:
      'A warm, all-gold take: a dancer in black sequins in front of a giant 2027, under the headline "Electronic City\'s New Year\'s Celebration". The Amazonia crest sits low, like a stamp of the night.',
    features: ["Electronic City's New Year's Celebration", 'Thursday 31st Dec · 8 PM', 'Every highlight listed under the headline'],
    bestFor: 'Instagram and WhatsApp Status',
    alt: "Amazonia 2027 poster in gold: a woman in a black sequinned dress dancing in front of a large 2027, under the headline Electronic City's New Year's Celebration. Thursday 31 December, 8 PM.",
  },
  {
    slug: 'nye-2027-hands-up-classic',
    title: 'Hands Up — Classic',
    format: 'Feed', ratio: '4:5', width: 875, height: 1125, widths: [480, 800],
    palette: 'Emerald stage lights and bokeh',
    description:
      'The first cut of the Hands Up artwork, with the Amazonia crest at the top left and the "Presented by" line at the top. A compact version that loads fast and shares well over messaging apps.',
    features: ['One pass · 2 stages · unlimited experience', '31.12 · 8 PM onwards', 'The venue and ticket numbers'],
    bestFor: 'WhatsApp forwards',
    alt: "Amazonia 2027 New Year's Eve poster: a woman dancing with one hand raised in a crowd under green light. 31.12, 8 PM onwards, Gold Coins Club & Resort, Electronic City.",
  },
];

const byPopup = (a: Poster, b: Poster) => (a.popup ?? 0) - (b.popup ?? 0);
export const POPUP_BANNERS = POSTERS.filter((p) => p.popup && p.format === 'Banner').sort(byPopup);
export const POPUP_POSTERS = POSTERS.filter((p) => p.popup && p.format !== 'Banner').sort(byPopup);
export const posterBySlug = (slug: string) => POSTERS.find((p) => p.slug === slug)!;

/**
 * The artwork, grouped by photograph. The nine files are three photographs
 * (the dancer, the red-carpet model, the selfie crew) in different sizes and
 * colourways, so /events/ shows each photograph ONCE and offers the other
 * sizes as downloads rather than repeating the same picture.
 */
export interface Design {
  key: string;
  name: string;
  /** The version shown on the page. */
  show: string;
  kicker: string;
  palette: string;
  description: string;
  features: string[];
  versions: { label: string; slug: string }[];
}
export const DESIGNS: Design[] = [
  {
    key: 'hands-up', name: 'Hands Up', show: 'nye-2027-hands-up-banner',
    kicker: 'The headline artwork',
    palette: 'Emerald stage lights and bokeh',
    description:
      'A dancer with one hand in the air under green stage lights, eyes closed, lost in the night. It is the face of Amazonia 2027: "New Year\'s Eve" runs right across the bottom, with the full line-up and every "Unlimited" promise arranged around her.',
    features: ['4+ celebrity DJs, belly dancers, live dhol', 'Fireworks and the countdown', '31.12 · 8 PM onwards', 'The venue: Gold Coins Club & Resort'],
    versions: [
      { label: 'Banner 2:1', slug: 'nye-2027-hands-up-banner' },
      { label: 'Feed 4:5', slug: 'nye-2027-hands-up-feed' },
      { label: 'Story 9:16', slug: 'nye-2027-hands-up-story' },
      { label: 'Gold edition 9:16', slug: 'nye-2027-golden-hour-story' },
      { label: 'Classic 4:5', slug: 'nye-2027-hands-up-classic' },
    ],
  },
  {
    key: 'red-carpet', name: 'Red Carpet', show: 'nye-2027-red-carpet-banner',
    kicker: 'The editorial look',
    palette: 'Deep crimson with black sequins',
    description:
      'A model in a sequinned black blazer and dark glasses against deep crimson, with a ghosted 2027 behind her. Clean and confident: the date and time on one side, the line-up, stay packages and venue on the other.',
    features: ['Thursday 31st Dec · 8 PM onwards', '"The Night" and "Unlimited" lists', 'Stay packages & poolside celebrations'],
    versions: [
      { label: 'Banner 2:1', slug: 'nye-2027-red-carpet-banner' },
      { label: 'Feed 4:5', slug: 'nye-2027-red-carpet-feed' },
      { label: 'Story 9:16', slug: 'nye-2027-red-carpet-story' },
    ],
  },
  {
    key: 'selfie-crew', name: 'The Selfie Crew', show: 'nye-2027-selfie-crew-story',
    kicker: 'The feeling of the night',
    palette: 'Warm stage gold and smoky black',
    description:
      'Friends mid-cheer in front of the lit-up main stage, with the gold-and-jungle Amazonia crest above them. This is the one that sells the night itself: the people you come with, the noise and the lights.',
    features: ['Full line-up in one line', '31st December · 8 PM onwards', 'Ticket apps listed'],
    versions: [{ label: 'Story 9:16', slug: 'nye-2027-selfie-crew-story' }],
  },
];

export const posterSrc = (p: Poster, w: number) => `/images/events/${p.slug}-${w}.webp`;
export const posterSrcset = (p: Poster) => p.widths.map((w) => `${posterSrc(p, w)} ${w}w`).join(', ');
export const posterJpg = (p: Poster) => `/images/events/${p.slug}-1200.jpg`;
export const posterLargest = (p: Poster) => posterSrc(p, p.widths[p.widths.length - 1]);

/** Line-icon paths (24×24, stroked) for the line-up. */
const ICON = {
  dj: 'M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z',
  dancer: 'M12 3l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 15.4 7 18.2l1.2-5.6L4 8.8l5.6-.6z',
  dhol: 'M4 8c0-1.7 3.6-3 8-3s8 1.3 8 3v8c0 1.7-3.6 3-8 3s-8-1.3-8-3zM4 8c0 1.7 3.6 3 8 3s8-1.3 8-3M8 10.7v7.8M16 10.7v7.8',
  fireworks: 'M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.5 3.5M15.6 15.6l3.5 3.5M4.9 19.1l3.5-3.5M15.6 8.4l3.5-3.5',
  countdown: 'M12 8v4l3 2M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9 2h6',
  drinks: 'M7 3h10l-1.2 7.5a3.8 3.8 0 0 1-7.6 0zM12 14.5V21M8 21h8',
  vip: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z',
  family: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a2.5 2.5 0 1 0 0-5M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 14.2c2.6.4 4.5 2.8 4.5 5.8',
  selfie: 'M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  fun: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14s1.5 2.5 4 2.5 4-2.5 4-2.5M9 9.5h.01M15 9.5h.01',
};

/** What the night includes, exactly as the posters list it. */
export const LINEUP = {
  night: [
    { t: '4+ Celebrity DJs', d: 'Spinning across two stages.', icon: ICON.dj },
    { t: 'Belly Dancers', d: 'Live performances through the night.', icon: ICON.dancer },
    { t: 'Live Dhol', d: 'Live dhol drummers to keep the floor moving.', icon: ICON.dhol },
    { t: 'Fireworks', d: 'The sky lit up as 2027 arrives.', icon: ICON.fireworks },
    { t: 'Countdown', d: 'Everyone counting down to midnight together.', icon: ICON.countdown },
  ],
  unlimited: [
    { t: 'Food & Drinks', d: 'Unlimited, on one pass.', icon: ICON.drinks },
    { t: 'VIP Zones', d: 'For groups who want a space of their own.', icon: ICON.vip },
    { t: 'Family Areas', d: 'Space for families to celebrate together.', icon: ICON.family },
    { t: 'Selfie Zone', d: 'A set built for the photos you will post at midnight.', icon: ICON.selfie },
    { t: 'Fun Activities', d: 'Things to do between the sets.', icon: ICON.fun },
  ],
};

/** How the night runs. Only the times the posters state. */
export const TIMELINE = [
  { time: '8 PM', t: 'Doors open', d: 'Passes in hand, the first sets start and the two stages come alive.' },
  { time: 'All night', t: 'Two stages, no let-up', d: 'Celebrity DJs, belly dancers and live dhol, with unlimited food and drinks throughout.' },
  { time: 'Midnight', t: 'Countdown & fireworks', d: 'Everyone together for the countdown, then fireworks as 2027 arrives.' },
];
