/**
 * ONE primary keyword per page. No two pages may target the same one.
 *
 * The old website had four pages competing for "best resort in Bangalore" and
 * three competing for "day outing", which is why none of them ranked properly.
 * The pre-flight gate fails the build if a duplicate primary keyword appears
 * here, or if a route is missing from this map.
 */
export interface KeywordTarget {
  route: string;
  primary: string;
  secondary: string[];
  intent: 'transactional' | 'commercial' | 'informational' | 'navigational';
}

export const KEYWORD_MAP: KeywordTarget[] = [
  { route: '/', primary: 'resort in electronic city bangalore',
    secondary: ['resort near electronic city', 'gold coins club and resort'], intent: 'transactional' },

  { route: '/day-outing/', primary: 'day outing resorts near bangalore',
    secondary: ['day out resort bangalore with swimming pool', 'day outing resort with rain dance'], intent: 'transactional' },
  { route: '/day-outing/packages-and-prices/', primary: 'day out packages bangalore price',
    secondary: ['day outing package price per person bangalore'], intent: 'transactional' },

  { route: '/stay/', primary: 'resort with rooms near electronic city',
    secondary: ['resort stay near electronic city bangalore'], intent: 'transactional' },
  { route: '/stay/sky-room/', primary: 'sky room gold coins resort', secondary: [], intent: 'navigational' },
  { route: '/stay/suite-room-with-private-pool/', primary: 'resort with private pool room bangalore',
    secondary: ['private pool villa near electronic city'], intent: 'transactional' },
  { route: '/stay/suite-room/', primary: 'suite room resort electronic city', secondary: [], intent: 'navigational' },
  { route: '/stay/heritage-cottage/', primary: 'cottage stay near electronic city', secondary: [], intent: 'transactional' },
  { route: '/stay/aqua-room/', primary: 'pool view room resort bangalore', secondary: [], intent: 'transactional' },
  { route: '/stay/camping-room/', primary: 'camping near electronic city bangalore',
    secondary: ['tent stay near bangalore'], intent: 'transactional' },

  { route: '/corporate-team-outing/', primary: 'corporate team outing resorts bangalore',
    secondary: ['corporate offsite venue bangalore', 'team building resort bangalore'], intent: 'transactional' },
  { route: '/weddings/', primary: 'wedding resort in bangalore',
    secondary: ['wedding venue with rooms bangalore'], intent: 'commercial' },
  { route: '/weddings/venues/', primary: 'outdoor wedding venue bangalore',
    secondary: ['wedding lawn bangalore', 'banquet hall electronic city'], intent: 'commercial' },
  { route: '/birthday-party-venue/', primary: 'birthday party resorts bangalore',
    secondary: ['pool party venue bangalore'], intent: 'transactional' },
  { route: '/family-get-together/', primary: 'family get together resort bangalore',
    secondary: ['family day out resort near bangalore'], intent: 'transactional' },
  { route: '/sunday-brunch/', primary: 'sunday brunch near electronic city',
    secondary: ['buffet lunch near hosur road'], intent: 'transactional' },
  { route: '/pre-wedding-photoshoot/', primary: 'pre wedding shoot location bangalore',
    secondary: ['photoshoot venue near electronic city'], intent: 'commercial' },
  { route: '/dine/', primary: 'restaurant near electronic city bangalore',
    secondary: ['bar near electronic city'], intent: 'transactional' },

  /* Retargeted 21 Aug from 'resort near electronic city for one day trip'.
     Search Console shows that phrasing gets no impressions at all, while
     'resorts near electronic city for day outing' pulled 198 impressions in 28
     days at position 8.7 — the single largest non-brand opportunity the site
     has, and the one term already close enough to page one to be worth moving. */
  { route: '/near/electronic-city/', primary: 'resorts near electronic city for day outing',
    secondary: ['resort near electronic city', 'family resorts near electronic city for day outing'],
    intent: 'transactional' },
  { route: '/near/hosur-road/', primary: 'day out resort near hosur road', secondary: [], intent: 'transactional' },
  { route: '/near/bommasandra/', primary: 'resorts near bommasandra for day outing', secondary: [], intent: 'transactional' },
  { route: '/near/attibele/', primary: 'day outing near attibele', secondary: [], intent: 'transactional' },
  { route: '/near/anekal/', primary: 'resort near anekal for day outing', secondary: [], intent: 'transactional' },
  { route: '/near/chandapura/', primary: 'day outing places near chandapura', secondary: [], intent: 'transactional' },
  { route: '/near/sarjapur-road/', primary: 'day outing near sarjapur road', secondary: [], intent: 'transactional' },
  { route: '/near/hsr-layout/', primary: 'resorts near hsr layout for day outing', secondary: [], intent: 'transactional' },
  { route: '/near/silk-board/', primary: 'day outing resort near silk board', secondary: [], intent: 'transactional' },

  { route: '/about/', primary: 'about gold coins club and resort', secondary: [], intent: 'navigational' },
  { route: '/contact/', primary: 'gold coins resort contact number', secondary: ['how to reach gold coins resort'], intent: 'navigational' },
  { route: '/reviews/', primary: 'gold coins club and resort reviews', secondary: [], intent: 'navigational' },
  { route: '/gallery/', primary: 'gold coins resort photos', secondary: [], intent: 'navigational' },
  { route: '/faq/', primary: 'gold coins resort faq', secondary: [], intent: 'informational' },
  { route: '/enquire/', primary: 'book gold coins club and resort', secondary: [], intent: 'transactional' },
  { route: '/blog/', primary: 'gold coins resort journal', secondary: [], intent: 'informational' },
  { route: '/terms/', primary: 'gold coins resort terms', secondary: [], intent: 'navigational' },
  { route: '/privacy/', primary: 'gold coins resort privacy', secondary: [], intent: 'navigational' },
  { route: '/events/', primary: 'new year party in electronic city',
    secondary: ['new years eve party bangalore 2027', 'amazonia 2027 gold coins'], intent: 'transactional' },
  { route: '/cancellation-policy/', primary: 'gold coins resort cancellation policy', secondary: [], intent: 'navigational' },

  { route: '/blog/day-outing-near-electronic-city-guide/', primary: 'day outing near electronic city',
    secondary: ['day outing guide electronic city'], intent: 'informational' },
  { route: '/blog/how-much-does-a-day-outing-cost-near-bangalore/', primary: 'how much does a day outing cost near bangalore',
    secondary: ['day out package price per head bangalore'], intent: 'informational' },
  { route: '/blog/team-outing-places-near-electronic-city/', primary: 'team outing places near electronic city',
    secondary: ['company outing venue electronic city'], intent: 'informational' },
  { route: '/blog/how-far-is-electronic-city-from-bangalore-areas/', primary: 'how far is electronic city from bangalore',
    secondary: ['electronic city drive time from hsr layout'], intent: 'informational' },
  { route: '/blog/what-is-included-in-a-day-outing-package/', primary: 'what is included in a day outing package',
    secondary: ['day outing package inclusions'], intent: 'informational' },
  { route: '/blog/planning-a-family-day-out-near-bangalore-with-kids/', primary: 'family day out near bangalore with kids',
    secondary: ['family outing with children near bangalore'], intent: 'informational' },
];
