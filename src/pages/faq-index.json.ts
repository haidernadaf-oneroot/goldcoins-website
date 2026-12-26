import type { APIRoute } from 'astro';
import { FAQS } from '../data/faqs';
import { ROOMS } from '../data/rooms';
import { PACKAGES } from '../data/packages';
import { SITE, CONTACT, ADDRESS, PROPERTY, POLICIES, MEAL_TIMES, BRUNCH, CATERING, VENUES, formatINR, isPending } from '@config/site';

/** Built at compile time. Fetched by the answer bar on first interaction only. */
export const GET: APIRoute = () => {
  const entries: { q: string; a: string; cat: string; url: string }[] = [];

  for (const f of FAQS) {
    entries.push({ q: f.q, a: f.a.replace('[[CONFIRM]]', '').trim(), cat: f.category, url: '/faq/' });
  }

  for (const r of ROOMS) {
    if (!isPending(r.fromPriceINR)) {
      entries.push({
        q: `How much is the ${r.name}?`,
        a: `The ${r.name} starts at ${formatINR(r.fromPriceINR as number)} per night plus GST, on the room-only or room-and-breakfast plan. Rates rise with the MAP and AP meal plans. Breakfast, pool access, Wi-Fi and parking are included.`,
        cat: 'Stays', url: `/stay/${r.slug}/`,
      });
    }
    for (const f of r.faqs) {
      entries.push({ q: `${f.q} (${r.name})`, a: f.a.replace('[[CONFIRM]]', '').trim(), cat: 'Stays', url: `/stay/${r.slug}/` });
    }
  }

  for (const p of PACKAGES) {
    if (!isPending(p.pricePerAdultINR)) {
      entries.push({
        q: `How much is the ${p.name}?`,
        a: `${formatINR(p.pricePerAdultINR as number)} per adult${isPending(p.pricePerChildINR) ? '' : ` and ${formatINR(p.pricePerChildINR as number)} per child aged 6 to 10`}, plus 5% GST. Children below 5 are free. It includes ${p.inclusions.slice(0, 4).join(', ').toLowerCase()}.`,
        cat: 'Day Outings', url: '/day-outing/packages-and-prices/',
      });
    }
  }

  entries.push(
    { q: 'Where is Gold Coins Club & Resort? What is the address?',
      a: `${ADDRESS.full}. It is roughly 3 km from Electronic City Phase 2 and about 10 minutes by road.`, cat: 'Getting Here', url: '/contact/' },
    { q: 'What is the phone number? How do I contact you?',
      a: `Call ${CONTACT.phonePrimaryDisplay} or ${CONTACT.phoneSecondaryDisplay}, message WhatsApp on ${CONTACT.whatsappDisplay}, or email ${CONTACT.emailBookings}. Reception is open ${CONTACT.officeHours}.`, cat: 'Getting Here', url: '/contact/' },
    { q: 'What are the check-in and check-out times?',
      a: `Check-in from ${PROPERTY.checkInDisplay}, check-out by ${PROPERTY.checkOutDisplay}, with one hour of grace. Early check-in or late check-out is ${formatINR(PROPERTY.earlyCheckInFeeINR)} plus GST, subject to availability.`, cat: 'Stays', url: '/stay/' },
    { q: 'What is the cancellation policy? Can I get a refund?',
      a: `${POLICIES.cancellation.map((c) => `${c.window}: ${c.refund}`).join('. ')}. An advance of ${POLICIES.advancePercent}% is required to confirm a booking.`, cat: 'Policies', url: '/cancellation-policy/' },
    { q: 'Are pets allowed?', a: 'Yes, pets are allowed. Please tell us when you book so the right room is arranged.', cat: 'Policies', url: '/faq/' },
    { q: 'What time is breakfast, lunch and hi-tea?',
      a: `Breakfast ${MEAL_TIMES.breakfast}, lunch ${MEAL_TIMES.lunch}, hi-tea ${MEAL_TIMES.hiTea}. Sunday brunch runs ${MEAL_TIMES.sundayBrunch}.`, cat: 'Dining & Brunch', url: '/dine/' },
    { q: 'How much is Sunday brunch?',
      a: `${formatINR(BRUNCH.pricePerAdultINR)} per adult${BRUNCH.gstIncluded ? '' : ' plus GST'}, ${BRUNCH.timings}. Children below ${BRUNCH.childFreeUnder} are free. Swimming pool access is included. Alcohol is available and charged separately. Booking is required.`, cat: 'Dining & Brunch', url: '/sunday-brunch/' },
    { q: 'Can I bring outside food or my own caterer?',
      a: `Outside food is not permitted for day guests or room guests. For events, outside catering is permitted with a ${POLICIES.outsideCateringRoyaltyPercent}% royalty. In-house catering is ${formatINR(CATERING.vegPerPlate)} per plate vegetarian and ${formatINR(CATERING.nonVegPerPlate)} non-vegetarian, plus GST.`, cat: 'Dining & Brunch', url: '/dine/' },
    { q: 'Is there a bar? Is alcohol served?',
      a: `Yes. The bar is licensed ${POLICIES.barLicenceHours}, and non-residents are welcome to dine and drink. Alcohol is permitted at events.`, cat: 'Dining & Brunch', url: '/dine/' },
    { q: 'What is the capacity for a wedding or a large event?',
      a: `${VENUES.map((v) => `${v.name} holds ${v.seated.toLocaleString('en-IN')} seated or ${v.floating.toLocaleString('en-IN')} floating`).join('; ')}. There is ${PROPERTY.eventSpaceSqft.toLocaleString('en-IN')} sq ft of event space in total.`, cat: 'Weddings', url: '/weddings/venues/' },
    { q: 'Until what time can we play music or have a DJ?',
      a: `Music is permitted until ${POLICIES.musicCurfew}. DJs and live music are allowed, and there is ${POLICIES.generatorBackup}.`, cat: 'Weddings', url: '/weddings/' },
    { q: 'What do EP, CP, MAP and AP mean?',
      a: 'EP is the European Plan, the room only. CP is the Continental Plan, room plus breakfast. MAP is the Modified American Plan, room plus breakfast and either lunch or dinner. AP is the American Plan, room plus all three meals.', cat: 'Stays', url: '/stay/' },
    { q: 'Is there parking?', a: `${PROPERTY.parking}, inside the campus and included.`, cat: 'Getting Here', url: '/contact/' },
    { q: 'Is the resort wheelchair accessible?', a: 'Yes, the property is wheelchair accessible.', cat: 'Policies', url: '/faq/' },
    { q: 'How old is the resort?', a: `Gold Coins Club & Resort has been operating since ${PROPERTY.establishedYear}.`, cat: 'Policies', url: '/about/' },
  );

  const seen = new Set<string>();
  const unique = entries.filter((e) => {
    const k = e.q.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });

  return new Response(JSON.stringify({ site: SITE.name, count: unique.length, entries: unique }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' },
  });
};
