/** Drive times used on the homepage hub and every hyperlocal page. */
export interface DriveTime {
  from: string;
  km: number | '__PENDING__';
  minutes: number | '__PENDING__';
  peakMinutes: number | '__PENDING__';
  href?: string;
}

/** ⚠️ CONFIRM distances and times against Google Maps for a typical Sunday. */
export const DRIVE_TIMES: DriveTime[] = [
  { from: 'Electronic City Phase 2', km: 3,  minutes: 10, peakMinutes: 18, href: '/near/electronic-city/' },
  { from: 'Electronic City Phase 1', km: 5,  minutes: 14, peakMinutes: 25, href: '/near/electronic-city/' },
  { from: 'Hosur Road corridor',    km: 6,  minutes: 15, peakMinutes: 26, href: '/near/hosur-road/' },
  { from: 'Bommasandra',             km: 8,  minutes: 18, peakMinutes: 30, href: '/near/bommasandra/' },
  { from: 'Chandapura',              km: 8,  minutes: 18, peakMinutes: 30, href: '/near/chandapura/' },
  { from: 'Anekal',                  km: 10, minutes: 22, peakMinutes: 32, href: '/near/anekal/' },
  { from: 'Attibele',                km: 15, minutes: 28, peakMinutes: 40, href: '/near/attibele/' },
  { from: 'HSR Layout',              km: 20, minutes: 40, peakMinutes: 65, href: '/near/hsr-layout/' },
  { from: 'Silk Board',              km: 22, minutes: 45, peakMinutes: 75, href: '/near/silk-board/' },
  { from: 'Sarjapur Road',           km: 25, minutes: 50, peakMinutes: 75, href: '/near/sarjapur-road/' },
];
