import type { Activity } from './types';

/**
 * ✅ CONFIRMED activity inventory, updated 7 Dec 2026 (lawn tennis and
 * outdoor badminton added from the management package flyer).
 * Nothing on the property costs extra once you are on a package.
 * Adventure activities require a minimum age of 12 and are part of the
 * Adventure Retreat package.
 * Rain dance runs as a session, 3:30 – 4:00 PM.
 */
export const ACTIVITIES: Activity[] = [
  // Included in every day-outing package
  { name: 'Swimming pool',       category: 'water',   included: true, note: 'Open 8:00 AM – 6:00 PM. Proper swimwear (nylon or polyester) is mandatory; changing rooms available.' },
  { name: 'Rain dance',          category: 'water',   included: true, note: 'Daily session 3:30 – 4:00 PM with music.' },
  { name: 'Cricket',             category: 'outdoor', included: true, note: 'On a proper ground.' },
  { name: 'Football',            category: 'outdoor', included: true },
  { name: 'Basketball',          category: 'outdoor', included: true },
  { name: 'Badminton',           category: 'outdoor', included: true },
  { name: 'Lawn tennis',         category: 'outdoor', included: true },
  { name: 'Indoor badminton',    category: 'indoor',  included: true },
  { name: 'Pickleball',          category: 'outdoor', included: true },
  { name: 'Table tennis',        category: 'indoor',  included: true },
  { name: 'Chess',               category: 'indoor',  included: true },
  { name: 'Carrom',              category: 'indoor',  included: true },
  { name: 'Tug of war',          category: 'outdoor', included: true },
  // Adventure zone — included in the Adventure Retreat package. Minimum age 12.
  { name: 'Zipline',             category: 'adventure', included: true, note: 'Adventure Retreat package. Minimum age 12.' },
  { name: 'Sky cycling',         category: 'adventure', included: true, note: 'Adventure Retreat package. Minimum age 12.' },
  { name: '20 rope activities',  category: 'adventure', included: true, note: 'Adventure Retreat package. Minimum age 12.' },
  { name: 'Wall climbing',       category: 'adventure', included: true, note: 'Adventure Retreat package. Minimum age 12.' },
];
