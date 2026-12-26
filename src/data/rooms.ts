import type { Room } from './types';

/**
 * ⚠️ CONFIRM every fromPriceINR and sizeSqft with Reservations before go-live.
 * Sizes marked below came from a third-party listing, not from Gold Coins.
 * The pre-flight gate blocks deployment while any price carries the PENDING sentinel.
 */
export const ROOMS: Room[] = [
  {
    slug: 'sky-room',
    name: 'Sky Room',
    category: 'Premium Room',
    shortDescription: 'A top-floor room with the widest views on the property.',
    longDescription:
      "The Sky Room sits on the upper level, which means light through most of the day and a long view over the grounds rather than into them. It is a straightforward, comfortable room: a good bed, a clean bathroom, air conditioning, and enough space to spread out without feeling like a corridor. Couples take it for the view. Families take it because the extra height keeps the room quieter when there is an event on the lawn below.",
    sizeSqft: 450,
    maxOccupancy: 4,
    bedConfiguration: 'King-size bed, extra beds on request',
    view: 'Over the resort grounds',
    fromPriceINR: null /* ✅ price on request, per management */,
    inclusions: ['Complimentary buffet breakfast', 'Swimming pool access', 'Free Wi-Fi', 'Free parking'],
    amenities: [
      { group: 'Comfort', items: ['Air conditioning', 'King bed', 'Wardrobe', 'Seating area'] },
      { group: 'Bathroom', items: ['Hot water', 'Toiletries', 'Towels', 'Shower'] },
      { group: 'Technology', items: ['Television', 'Wi-Fi', 'Charging points'] },
      { group: 'Outdoor', items: ['Elevated view', 'Natural light'] },
    ],
    images: [],
    faqs: [
      { q: 'Is breakfast included in the Sky Room rate?', a: 'Yes. A complimentary buffet breakfast is included with every room. Swimming pool access, Wi-Fi and parking are included as well.' },
      { q: 'Can we add an extra bed?', a: 'Yes. An extra bed or extra person is charged from ₹1,499 plus GST per night in the Aqua Room and Heritage Cottage, and from ₹1,999 plus GST in the suites. The rate rises if you add meal plans. Children below five stay free.' },
      { q: 'Is the swimming pool included for room guests?', a: 'Yes, pool access is included for guests staying in the room during pool operating hours.' },
      { q: 'What are the check-in and check-out times?', a: 'Check-in is from 2:00 PM and check-out is by 12:00 noon, with one hour of grace. Early check-in or late check-out can be arranged at ₹1,000 plus GST, subject to availability.' },
    ],
    metaTitle: 'Sky Room | Gold Coins Club & Resort, Electronic City',
    metaDescription:
      'Stay in the Sky Room at Gold Coins Club & Resort, Electronic City. A 265 sq ft upper-floor room with wide views, breakfast and pool access included.',
  },
  {
    slug: 'suite-room-with-private-pool',
    name: 'Suite Room with Private Pool',
    category: 'Suite',
    shortDescription: 'The largest suite on the property, with its own plunge pool.',
    longDescription:
      "This is the room people book when the stay itself is the occasion. A separate sitting area, a larger bathroom, and a private plunge pool immediately outside that you do not share with anybody. It is the quietest way to use the resort: you can spend an entire evening without walking to the main pool at all. Popular for anniversaries, honeymoons and the couple staying over after their own wedding here.",
    sizeSqft: 320,
    maxOccupancy: 4,
    bedConfiguration: 'King bed, extra beds on request',
    view: 'Private pool and garden',
    fromPriceINR: null /* ✅ price on request, per management */,
    inclusions: ['Complimentary buffet breakfast', 'Private plunge pool', 'Main pool access', 'Free Wi-Fi', 'Free parking'],
    amenities: [
      { group: 'Comfort', items: ['Air conditioning', 'King bed', 'Separate sitting area', 'Wardrobe'] },
      { group: 'Bathroom', items: ['Hot water', 'Toiletries', 'Towels', 'Shower'] },
      { group: 'Technology', items: ['Television', 'Wi-Fi', 'Charging points'] },
      { group: 'Outdoor', items: ['Private plunge pool', 'Private sit-out', 'Garden access'] },
    ],
    images: [],
    faqs: [
      { q: 'Is the private pool exclusive to this room?', a: 'Yes. The plunge pool attached to this suite is for the use of guests staying in the suite only.' },
      { q: 'Is the private pool heated?', a: 'The plunge pool is unheated and stays at Bengaluru’s pleasant ambient temperature. If you are visiting in the cooler months, mention it when you enquire and our team will advise.' },
      { q: 'Can we use the main resort pool as well?', a: 'Yes, suite guests have full access to the main swimming pool during operating hours.' },
      { q: 'Is this suite suitable for a family with children?', a: 'It can accommodate up to three guests. Because the plunge pool is directly outside the room, children must be supervised at all times.' },
    ],
    metaTitle: 'Suite with Private Pool | Gold Coins Resort Bangalore',
    metaDescription:
      'Book the Suite Room with Private Pool at Gold Coins Club & Resort, Electronic City. 290 sq ft, private plunge pool, separate sitting area and breakfast.',
  },
  {
    slug: 'suite-room',
    name: 'Suite Room',
    category: 'Suite',
    shortDescription: 'A larger room with a separate sitting area, without the private pool.',
    longDescription:
      "The same generous footprint as the pool suite, minus the plunge pool, at a lower rate. A separate sitting area makes a real difference on a two-night stay, and the extra space suits a small family better than a standard room. It opens onto the grounds, so you are a short walk from the main pool and the restaurant.",
    sizeSqft: 290,
    maxOccupancy: 4,
    bedConfiguration: 'Queen and twin beds',
    view: 'Garden',
    fromPriceINR: null, // HIDDEN: room prices commented out. Restore: fromPriceINR: 6999,
    inclusions: ['Complimentary buffet breakfast', 'Swimming pool access', 'Free Wi-Fi', 'Free parking'],
    amenities: [
      { group: 'Comfort', items: ['Air conditioning', 'King bed', 'Separate sitting area', 'Wardrobe'] },
      { group: 'Bathroom', items: ['Hot water', 'Toiletries', 'Towels', 'Shower'] },
      { group: 'Technology', items: ['Television', 'Wi-Fi', 'Charging points'] },
      { group: 'Outdoor', items: ['Garden access', 'Sit-out'] },
    ],
    images: [],
    faqs: [
      { q: 'What is the difference between this and the Suite with Private Pool?', a: 'The footprint and interiors are comparable. This suite does not have the attached private plunge pool, which is reflected in the rate.' },
      { q: 'Is it suitable for three adults?', a: 'Yes. An extra bed for a third adult is charged from ₹1,999 plus GST per night in the Suite Room. Children below five stay free; children aged six to ten are charged, which includes the extra bed and food.' },
      { q: 'How far is it from the main pool?', a: 'It is a short walk across the grounds. All accommodation on the property is within a few minutes of the pool and restaurant.' },
      { q: 'Is breakfast included?', a: 'Yes. A complimentary buffet breakfast is included with the room, along with pool access, Wi-Fi and free parking.' },
    ],
    metaTitle: 'Suite Room | Gold Coins Club & Resort, Electronic City',
    metaDescription:
      'The Suite Room at Gold Coins Club & Resort, Electronic City. 290 sq ft with a separate sitting area, garden access, breakfast and pool access included.',
  },
  {
    slug: 'heritage-cottage',
    name: 'Heritage Cottage',
    category: 'Cottage',
    shortDescription: 'A standalone cottage on the grounds, simple and quiet.',
    longDescription:
      "A freestanding cottage rather than a room in a block, which is the whole point of it. You step out of your door onto the grounds instead of into a corridor. It is compact and it is simple, so book it for the setting and the privacy rather than for the square footage. Guests who want to be away from the event lawns on a busy weekend tend to end up here.",
    sizeSqft: 190,
    maxOccupancy: 3,
    bedConfiguration: 'Queen and twin beds',
    view: 'Grounds',
    fromPriceINR: null, // HIDDEN: room prices commented out. Restore: fromPriceINR: 4999,
    inclusions: ['Complimentary buffet breakfast', 'Swimming pool access', 'Free Wi-Fi', 'Free parking'],
    amenities: [
      { group: 'Comfort', items: ['Air conditioning', 'Queen bed', 'Wardrobe'] },
      { group: 'Bathroom', items: ['Hot water', 'Toiletries', 'Towels'] },
      { group: 'Technology', items: ['Television', 'Wi-Fi', 'Charging points'] },
      { group: 'Outdoor', items: ['Standalone cottage', 'Direct grounds access', 'Sit-out'] },
    ],
    images: [],
    faqs: [
      { q: 'Is the cottage detached from the other rooms?', a: 'Yes. It is a standalone structure on the grounds rather than a room within a block, which makes it noticeably more private.' },
      { q: 'How large is it?', a: 'It is a compact 160 sq ft. It is the smallest accommodation on the property, and it is priced accordingly.' },
      { q: 'Can three people stay in a cottage?', a: 'The cottage comfortably takes two guests. For three, the Suite Room or Sky Room is the better choice.' },
      { q: 'Is it quieter than the main rooms?', a: 'Generally yes, particularly when there is an event on the main lawn. Tell us at the time of booking if quiet matters and we will place you accordingly.' },
    ],
    metaTitle: 'Heritage Cottage | Gold Coins Resort, Electronic City',
    metaDescription:
      'Stay in a standalone Heritage Cottage at Gold Coins Club & Resort, Electronic City. Private, quiet, with direct access to the grounds and pool.',
  },
  {
    slug: 'aqua-room',
    name: 'Aqua Room',
    category: 'Premium Room',
    shortDescription: 'A room facing the water, closest to the pool.',
    longDescription:
      "The Aqua Room is positioned near the water, which is exactly why people ask for it. Step out and you are at the pool in under a minute, which matters a great deal if you are travelling with children who intend to be in the water from morning to evening. Inside it is a comfortable, well-kept room with air conditioning and a good bathroom.",
    sizeSqft: 120,
    maxOccupancy: 2,
    bedConfiguration: 'Sofa-cum-bed',
    view: 'Pool and water',
    fromPriceINR: null, // HIDDEN: room prices commented out. Restore: fromPriceINR: 3999,
    inclusions: ['Complimentary buffet breakfast', 'Swimming pool access', 'Free Wi-Fi', 'Free parking'],
    amenities: [
      { group: 'Comfort', items: ['Air conditioning', 'King bed', 'Wardrobe'] },
      { group: 'Bathroom', items: ['Hot water', 'Toiletries', 'Towels', 'Shower'] },
      { group: 'Technology', items: ['Television', 'Wi-Fi', 'Charging points'] },
      { group: 'Outdoor', items: ['Water view', 'Steps from the pool'] },
    ],
    images: [],
    faqs: [
      { q: 'How close is it to the swimming pool?', a: 'It is one of the closest rooms to the water. For families whose children want to be in and out of the pool all day, it is the most practical room on the property.' },
      { q: 'Does the room have a pool view?', a: 'Yes, the room faces the water.' },
      { q: 'Is it noisy during the day?', a: 'It is close to an active pool area, so it is livelier than the cottages during the day. If you want quiet, the Heritage Cottage or Sky Room is a better fit.' },
      { q: 'Are pool towels provided?', a: 'Yes, towels are provided for guests staying in the room.' },
    ],
    metaTitle: 'Aqua Room | Gold Coins Club & Resort, Electronic City',
    metaDescription:
      'The Aqua Room at Gold Coins Club & Resort, Electronic City, sits beside the water and steps from the swimming pool. Breakfast and pool access included.',
  },
  {
    slug: 'camping-room',
    name: 'Camping Room',
    category: 'Camping',
    shortDescription: 'Tented accommodation on the grounds, for groups and younger guests.',
    longDescription:
      "Tented accommodation set up on the grounds, with proper beds rather than sleeping bags. It works best for larger groups, college and corporate teams, and children old enough to think sleeping outdoors is the entire point of the trip. It is basic by design and priced to match, and it is the option most often paired with a bonfire evening.",
    sizeSqft: 120,
    maxOccupancy: 2,
    bedConfiguration: 'Sofa-cum-bed',
    view: 'Grounds',
    fromPriceINR: null /* ✅ still sold; price on request */,
    inclusions: ['Complimentary buffet breakfast', 'Swimming pool access', 'Free parking'],
    amenities: [
      { group: 'Comfort', items: ['Proper beds', 'Bedding provided'] },
      { group: 'Bathroom', items: ['Shared washroom access'] },
      { group: 'Outdoor', items: ['On the grounds', 'Bonfire area nearby'] },
    ],
    images: [],
    faqs: [
      { q: 'Is this a real tent?', a: 'Yes, it is tented accommodation pitched on the grounds, set up with proper beds and bedding rather than sleeping bags.' },
      { q: 'Where is the washroom?', a: 'Camping guests use the shared washroom block a short walk from the tents, kept clean and lit through the night.' },
      { q: 'Is it suitable for children?', a: 'It suits older children and teenagers well, especially in a group. For young children, a room is the more comfortable choice.' },
      { q: 'Can we have a bonfire?', a: 'Yes — an evening bonfire is usually arranged for camping groups, subject to weather. Request it when you book so the team keeps it ready.' },
    ],
    metaTitle: 'Camping at Gold Coins Club & Resort, Electronic City',
    metaDescription:
      'Tented camping accommodation at Gold Coins Club & Resort, Electronic City. Proper beds on the grounds, pool access and bonfire evenings for groups.',
  },
];
