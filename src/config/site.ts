/**
 * SINGLE SOURCE OF TRUTH for all business data.
 * Nothing in this codebase may hardcode a phone number, address, email or price.
 * Import from here, always.
 *
 * Values marked  // ⚠️ CONFIRM  were gathered from the old website or third-party
 * listings and MUST be verified by Gold Coins management before go-live.
 * The pre-flight gate (scripts/check-build.mjs) lists every one of them.
 */

export const PENDING = '__PENDING__' as const;
export type Pending = typeof PENDING;
/** Use for any value awaiting real data. Components must not render PENDING. */
export const isPending = (v: unknown): boolean =>
  v === PENDING || v === undefined || v === null || v === '' || v === 0;

export const SITE = {
  /* The host serves www as the primary address and 308-redirects the bare
     domain to it, so canonicals, the sitemap and schema must all say www —
     a canonical that points at a redirecting URL is a mixed signal to Google. */
  url: 'https://www.goldcoinsresort.in',
  /** The ONE canonical brand string. Never vary it. */
  name: 'Gold Coins Club & Resort',
  shortName: 'Gold Coins',
  legalName: 'Gold Coins Club & Resort',
  tagline: 'Leave the city behind',
  positioning: 'Resort in Electronic City, Bangalore',
  locale: 'en_IN',
  lang: 'en-IN',
  currency: 'INR',
  currencySymbol: '₹',
  themeColor: '#0D3802',
} as const;

export const CONTACT = {
  phonePrimary: '+919035800200',
  phonePrimaryDisplay: '+91 90358 00200',
  phoneSecondary: '+917676217245',
  phoneSecondaryDisplay: '+91 76762 17245',
  /** International format. NO plus sign, NO spaces. wa.me requires exactly this. */
  whatsapp: '919035800200',        // ✅ updated 30/10/2026 (replaces 76762 17242)
  whatsappDisplay: '+91 90358 00200',
  /** ✅ Single public email — bookings only, per management (19/08/2026). */
  emailBookings: 'bookings@goldcoinsresort.in',
  responsePromise: 'We reply within 2 hours, 24×7',
  officeHours: '24 hours, all days',
  /** ⚠️ A second WhatsApp line for corporate and wedding enquiries was
   *  requested. Add the number here once it exists. */
  whatsappEvents: '919187453373',  // ✅ corporate & wedding enquiries
} as const;

export const ADDRESS = {
  streetAddress: 'No. 45/1, Andapura, Off Huskur Road',
  locality: 'Electronic City Phase II',
  subLocality: 'Anekal Taluk',
  city: 'Bengaluru',
  region: 'Karnataka',
  postalCode: '560100',
  country: 'IN',
  countryName: 'India',
  full: 'No. 45/1, Andapura, Off Huskur Road, Electronic City Phase II, Anekal Taluk, Bengaluru, Karnataka 560100',
  // ⚠️ CONFIRM — replace with the exact GPS pin of the property gate
  latitude: 12.828526,   // ✅ gate GPS confirmed
  longitude: 77.701773,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Gold+Coins+Club+%26+Resort+Electronic+City+Bengaluru',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Gold+Coins+Club+%26+Resort+Electronic+City+Bengaluru',
} as const;

export const PROPERTY = {
  establishedYear: 1994,          // ✅ confirmed by management (matches the logo, "SINCE 1994")
  rooms: 59,                      // ⚠️ CONFIRM — from a third-party listing
  acres: 12,                      // ✅ confirmed
  eventSpaceSqft: 22000,
  restaurants: 3,                 // ✅ Gazebo Multicuisine, Satellite Bar & Restaurant, Khingpar Pan Asian
  guestsHostedPerYear: 100000,    // ✅ corrected 19/08/2026 — around 1 lakh per year
  checkIn: '14:00',
  checkInDisplay: '2:00 PM',
  checkOut: '12:00',
  checkOutDisplay: '12:00 noon',
  graceHours: 1,
  earlyCheckInFeeINR: 1000,       // + 5% GST
  lateCheckOutFeeINR: 1000,       // + 5% GST
  minCheckInAge: 18,              // ✅ confirmed 18+
  dayOutTimings: '9:00 AM – 6:00 PM',  // ✅ confirmed, same on weekends
  parking: 'Free on-site parking',
  wheelchairAccessible: true,
  petsAllowed: true,              // ✅ confirmed
  gstPercent: 5,
} as const;

/**
 * The current headline event. It drives the "Events" button in the header,
 * the /events/ page and the poster popup shown once per visit.
 * Set `active: false` to remove the button and the popup.
 * The popup also stops opening by itself after `endsAt`.
 * Poster images and per-poster copy live in src/data/newYearEvent.ts.
 */
export const EVENT = {
  active: true,
  name: 'Amazonia 2027',
  title: "Amazonia 2027 — New Year's Eve",
  tagline: "Electronic City's biggest celebration",
  menuLabel: 'Events',
  href: '/events/',
  startsAt: '2026-12-31T20:00:00+05:30',
  endsAt: '2027-01-01T06:00:00+05:30',
  dateDisplay: 'Thursday, 31 December',
  dateShort: '31 Dec',
  timeDisplay: '8 PM onwards',
  format: 'One pass · 2 stages · Unlimited experience',
  presentedWith: 'Meghraj Entertainment',
  /** Third-party ticketing apps shown on the posters. Names only — no links
   *  until management supplies the exact listing URLs. */
  ticketApps: ['BookMyShow', 'HighApe', 'District', 'Scenes'],
  phones: [
    { tel: '+917676217251', display: '76762 17251' },
    { tel: '+917676217242', display: '76762 17242' },
    { tel: '+919025800200', display: '90258 00200' },
  ],
} as const;

/** ✅ Confirmed policies (management answer book, 19 Aug 2026). */
export const POLICIES = {
  cancellation: [
    { window: 'More than 48 hours before arrival', refund: '75% refund' },
    { window: 'Within 24 hours of arrival',        refund: '50% refund' },
  ],
  advancePercent: 40,
  weddingAdvancePercent: 50,
  childFreeUnder: 5,
  childChargeableFrom: 6,
  childChargeableTo: 10,
  idRequired: 'Any government photo ID except PAN card',
  outsideFoodAllowed: false,
  /** Weddings & events: in-house catering. Outside caterers only in very rare
   *  cases, and only after discussion with management. */
  outsideCateringAllowed: false,
  outsideCateringNote: 'In-house catering. Outside caterers are considered only in very rare cases, after discussion with management.',
  outsideDecoratorAllowed: true,
  outsideAlcoholAllowed: false,
  corkagePercentMRP: 40,
  musicCurfew: '10:30 PM',
  poolHours: '8:00 AM – 6:00 PM',
  poolSwimwearNote: 'Proper swimwear (nylon or polyester) is mandatory. Changing rooms are available. Towels are provided for resident guests; day guests bring their own.',
  rainDanceSession: '3:30 PM – 4:30 PM',
  smokingNote: 'Permitted in allocated areas only; the team will guide you on site.',
  transportArranged: false,
  barLicenceHours: '11:00 AM – 11:00 PM',
  nonResidentsWelcomeToDine: true,
  jainFoodAvailable: true,
  generatorBackup: '24/7 power backup',
  rightsOfAdmissionReserved: true,
  adventureMinAge: 12,
  nearestMetro: 'Huskur Road Metro, 2.5 km — Ola and Uber available from the station',
} as const;

/** ✅ Confirmed meal service times. */
export const MEAL_TIMES = {
  breakfast: '8:00 AM – 10:00 AM',
  lunch: '1:00 PM – 2:30 PM',
  hiTea: '4:30 PM – 5:30 PM',
  sundayBrunch: '11:30 AM – 3:30 PM',
} as const;

/** ✅ Confirmed Sunday brunch. */
export const BRUNCH = {
  pricePerAdultINR: 1499,
  /** ✅ Children 6–10: ₹999 (confirmed 19/08/2026); below 5 free. */
  pricePerChildINR: 999,
  childAgeRange: '6–10',
  gstIncluded: false,
  childFreeUnder: 5,
  timings: '11:30 AM – 3:30 PM',
  poolAccessIncluded: true,
  alcoholAvailable: true,
  alcoholChargedSeparately: true,
  bookingRequired: true,
  bookingLeadTime: '2–3 days ahead is ideal; minimum 1 day prior',
  headline: '35+ buffet dishes and 5+ live counters, with live music, a caricature artist and pottery.',
  includes: ['35+ buffet delicacies', '5+ live food counters', 'Live music', 'Caricature artist', 'Pottery activities', 'Swimming pool and rain dance', 'Indoor, outdoor and adventure activities'],
} as const;

/** ✅ Confirmed corporate capability. */
export const CORPORATE = {
  meetingTheatrePax: 100,
  meetingClusterPax: 50,
  meetingUShapePax: 50,
  teamActivityMaxPax: 90,
  /** AV on site, exactly as confirmed: screen, microphones, PA, stage, podium. */
  av: ['Screen', 'Microphones', 'PA system', 'Stage', 'Podium'],
  generator: true, wifi: true, airConditioning: true, breakoutSpaces: true,
  transportArranged: false,
  advanceNoticeDays: 3,
  teamBuildingNote: 'Facilitated team-building sessions run 1 to 1.5 hours depending on group size, for up to 90 participants.',
  /** ✅ Corporate catering per head, exclusive of GST. Minimum 20 people. */
  catering: {
    breakfastOnly: 699,
    workingLunchVeg: 1299,
    workingLunchNonVeg: 1699,
    teaBreakWithSnacks: 225,
    fullDayWithDinnerVeg: 3499,
    fullDayWithDinnerNonVeg: 3899,
    minimumPax: 20,
    gstIncluded: false,
  },
  /** Anonymised, real, confirmed by management. */
  recentGroups: [
    '180-person corporate day outing — 1 August 2026',
    '400-person school picnic — 5 August 2026',
    '180-person corporate event — 24 July 2026',
    '175-person corporate day — 9 July 2026',
    '150-person corporate event — 3 July 2026',
    '200-person corporate day — 19 June 2026',
  ],
} as const;

/**
 * Event spaces.
 * AREAS are ✅ confirmed by management. SEATED/FLOATING head counts are still
 * ⚠️ UNCONFIRMED (they come from the WedMeGood listing) — management confirmed
 * "3 wedding venues open" and asked to hold the Banquet Hall figures for now.
 */
export const VENUES = [
  // ✅ Head counts confirmed by the events team, 19 Aug 2026. Areas confirmed earlier.
  { slug: 'main-lawn',    name: 'Main Lawn',    seated: 400, floating: 1000, areaSqft: 10000,
    theatre: 400, uShape: 200, cluster: 200,
    suitableFor: ['Weddings', 'Receptions', 'Large corporate events', 'Sangeet'] },
  { slug: 'poolside',     name: 'Poolside Lawn', seated: 800, floating: 2000, areaSqft: 15000,
    theatre: 800, uShape: 400, cluster: 400,
    suitableFor: ['Weddings', 'Large receptions', 'Cocktail evenings', 'Pool parties'] },
  { slug: 'patio-lawn',   name: 'Patio Lawn',   seated: 250, floating: 350,  areaSqft: 5000,
    theatre: 250, uShape: 125, cluster: 100,
    suitableFor: ['Haldi', 'Mehendi', 'Intimate weddings', 'Team lunches'] },
  { slug: 'banquet-hall', name: 'Banquet Hall', seated: 300, floating: 500,
    areaSqft: PENDING as number | Pending,
    theatre: 300, uShape: 200, cluster: 150,
    suitableFor: ['Weddings', 'Conferences', 'Birthday parties', 'Air-conditioned events'] },
  { slug: 'glass-house',  name: 'Glass House',  seated: 100, floating: 150,
    areaSqft: PENDING as number | Pending,
    theatre: 100, uShape: 50, cluster: 50,
    suitableFor: ['Baby showers', 'Intimate functions', 'Private dinners'] },
] as const;

/** What the venue permits — decision-critical, currently only documented on WedMeGood. */
export const VENUE_POLICIES = [
  { label: 'In-house catering',            allowed: true,  note: 'Outside caterers only in very rare cases, with management approval' },
  { label: 'Outside decorators',           allowed: true,  note: 'Partner decorators can also be recommended' },
  { label: 'DJ and live music',            allowed: true,  note: 'Until 10:30 PM' },
  { label: 'Bar and alcohol service',      allowed: true,  note: 'Licensed 11:00 AM – 11:00 PM. Outside alcohol not permitted' },
  { label: 'Mandap setup and baraat entry',allowed: true,  note: '' },
  { label: 'Green rooms',                  allowed: true,  note: 'Two rooms available' },
  { label: '24/7 power backup',            allowed: true,  note: '' },
  { label: 'Wheelchair access',            allowed: true,  note: '' },
  { label: 'Ample free parking',           allowed: true,  note: '' },
] as const;

/** ✅ Confirmed per-plate catering rates. GST is extra at 5%. */
export const CATERING = {
  vegPerPlate: 1199,
  nonVegPerPlate: 1599,
  gstIncluded: false,
  gstPercent: 5,
  minimumGuests: null,             // confirmed: no minimum
  outsideCateringRoyaltyPercent: 25,
} as const;

export const SOCIAL = {
  instagram: 'https://www.instagram.com/goldcoinsclub',           // ✅ corrected handle
  facebook: 'https://www.facebook.com/share/1JSBhHTfzt/',          // ✅ confirmed
  youtube: 'https://youtube.com/@goldcoinsclubresort',             // ✅ confirmed
  linkedin: 'https://www.linkedin.com/company/goldcoinsclub/',     // ✅ confirmed
} as const;

/** Third-party profiles — used for sameAs schema and the reviews page. */
export const PROFILES = {
  tripadvisor:
    'https://www.tripadvisor.in/Hotel_Review-g297628-d1143912-Reviews-Gold_Coins_Club_Resort-Bengaluru_Bangalore_District_Karnataka.html',
  wedmegood: 'https://www.wedmegood.com/wedding-venues/Gold-Coin-Club-and-Resort-749549',
  justdial: PENDING as string | Pending,
  googleBusiness: PENDING as string | Pending,
} as const;

export const ANALYTICS = {
  ga4Id: 'G-W1KSFJF84Z',                  // ✅ confirmed 19/08/2026
  clarityId: PENDING as string | Pending,
} as const;

/**
 * Enquiry form → Bigin by Zoho, "Website Enquiry" form (created 19/08/2026).
 * Public form: https://in.bigin.online/org60069764859/forms/website-enquiry
 * Submits to the Room Bookings pipeline; the Stage is set per occasion.
 * The two PENDING tokens come from the form's Embed → Source code
 * (Settings → Forms → Website Enquiry → share icon → Source → Copy Source code):
 * they are the values of the xnQsjsdp and xmIwtLD hidden inputs.
 * Until they are filled, the form falls back to opening WhatsApp.
 */
export const FORMS = {
  provider: 'bigin-webform',
  actionUrl: 'https://bigin.zoho.in/crm/WebForm',
  xnQsjsdp: '6d3c722784fcfffdbc75fad0f6e6780752bd5a722336a78821925c7ad42e8570',
  xmIwtLD: 'cca7a672790fdfb3aebf71e13ebf940645607917eb2e265254311360528a2b2180d48b8e4d3c347807f3e5513d5ab6ae',
  /** Base64 of "Potentials" — read from the live form. */
  actionType: 'UG90ZW50aWFscw==',
  pipeline: 'Room Bookings Standard',
  /** Occasion → Bigin stage. Anything unlisted lands in 'Events'. */
  stageByOccasion: {
    'Stay': 'Rooms',
    'Day Outing': 'Day out',
    'Sunday Brunch': 'Day out',
    'Wedding': 'Weddings',
  } as Record<string, string>,
  defaultStage: 'Events',
  returnUrl: `${SITE.url}/enquiry-thanks/`,
} as const;

/* ------------------------------------------------------------------ */
/* WhatsApp — the primary conversion surface                           */
/* ------------------------------------------------------------------ */

export type WaContext =
  | 'general' | 'day-outing' | 'corporate' | 'wedding' | 'birthday'
  | 'family' | 'brunch' | 'photoshoot' | 'stay';

const WA_MESSAGES: Record<WaContext, string> = {
  general:      `Hi ${SITE.name}, I'd like to know more about the resort.`,
  'day-outing': `Hi ${SITE.name}, I'd like day outing details.\nDate: \nAdults: \nKids: `,
  corporate:    `Hi ${SITE.name}, enquiring about a corporate team outing.\nDate: \nTeam size: \nCompany: `,
  wedding:      `Hi ${SITE.name}, enquiring about a wedding.\nDate: \nGuests: \nFunction: `,
  birthday:     `Hi ${SITE.name}, enquiring about a birthday party.\nDate: \nGuests: \nAge: `,
  family:       `Hi ${SITE.name}, enquiring about a family get-together.\nDate: \nGuests: `,
  brunch:       `Hi ${SITE.name}, I'd like to book Sunday brunch.\nDate: \nAdults: \nKids: `,
  photoshoot:   `Hi ${SITE.name}, enquiring about a photoshoot at the resort.\nDate: \nType: `,
  stay:         `Hi ${SITE.name}, checking availability for a stay.\nCheck-in: \nNights: \nGuests: `,
};

/** Build a wa.me deep link with a URL-encoded, context-specific pre-filled message. */
export function waLink(context: WaContext = 'general', override?: string): string {
  const text = override ?? WA_MESSAGES[context] ?? WA_MESSAGES.general;
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Room-specific WhatsApp pre-fill. */
export function waRoomLink(roomName: string): string {
  return waLink(
    'stay',
    `Hi ${SITE.name}, checking availability for the ${roomName}.\nCheck-in: \nNights: \nGuests: `,
  );
}

/** Package-specific WhatsApp pre-fill. */
export function waPackageLink(packageName: string): string {
  return waLink(
    'day-outing',
    `Hi ${SITE.name}, I'd like to book the ${packageName} day outing package.\nDate: \nAdults: \nKids: `,
  );
}

/** Area-specific WhatsApp pre-fill for the hyperlocal pages. */
export function waAreaLink(area: string): string {
  return waLink(
    'general',
    `Hi ${SITE.name}, I'm coming from ${area}. I'd like details on a day outing.\nDate: \nAdults: \nKids: `,
  );
}


/* ------------------------------------------------------------------ */
/* Meal plans                                                          */
/* These four abbreviations appear on every tariff in Indian           */
/* hospitality and almost no guest knows them. They must NEVER appear  */
/* on the website without their meaning stated alongside.              */
/* ------------------------------------------------------------------ */

export interface MealPlan {
  code: 'EP' | 'CP' | 'MAP' | 'AP';
  name: string;
  short: string;
  includes: string;
  meals: string[];
}

export const MEAL_PLANS: MealPlan[] = [
  { code: 'EP',  name: 'European Plan',
    short: 'Room only',
    includes: 'The room only. No meals are included.',
    meals: [] },
  { code: 'CP',  name: 'Continental Plan',
    short: 'Room and breakfast',
    includes: 'The room plus breakfast.',
    meals: ['Breakfast'] },
  { code: 'MAP', name: 'Modified American Plan',
    short: 'Room, breakfast and one main meal',
    includes: 'The room plus breakfast, and either lunch or dinner — your choice.',
    meals: ['Breakfast', 'Lunch or dinner'] },
  { code: 'AP',  name: 'American Plan',
    short: 'Room and all meals',
    includes: 'The room plus breakfast, lunch and dinner. Everything is covered.',
    meals: ['Breakfast', 'Lunch', 'Dinner'] },
];

export const mealPlan = (code: MealPlan['code']): MealPlan =>
  MEAL_PLANS.find((p) => p.code === code)!;

/** "CP (Continental Plan) — room and breakfast" */
export const mealPlanLabel = (code: MealPlan['code']): string => {
  const p = mealPlan(code);
  return `${p.code} (${p.name}) — ${p.short.toLowerCase()}`;
};

export const formatINR = (n: number): string =>
  `₹${n.toLocaleString('en-IN')}`;
