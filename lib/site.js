// Central place for the business details used across the site.
// Edit these values to update phone numbers, links, address etc. everywhere at once.

// The public address of the site, used for canonical links, the sitemap and social previews.
// Change it here if the domain changes (or override it with a NEXT_PUBLIC_SITE_URL variable in Vercel).
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hellinails.co.il').replace(/\/$/, '');

export const site = {
  name: 'חלי כהן - ציפורניים',
  brand: 'The Nail Room',
  tagline: 'סטודיו בוטיק לציפורניים',
  services: ['לק ג׳ל', 'מבנה אנטומי', 'מניקור משולב'],
  englishName: 'Helli Nails',
  phone: '054-5469434',
  phoneHref: 'tel:0545469434',
  phoneIntl: '+972545469434',
  whatsapp: 'https://wa.me/972545469434',
  instagramAccount: 'the.nail.room_byhelli',
  instagramHandle: '@the.nail.room_byhelli',
  instagram: 'https://www.instagram.com/the.nail.room_byhelli/',
  instagramDm: 'https://ig.me/m/the.nail.room_byhelli',
  facebook: 'https://www.facebook.com/profile.php?id=100089653910595',
  maps: 'https://maps.app.goo.gl/EYL3bhT9ruxoFnjz7?g_st=com.google.maps.preview.copy',
  address: 'אני נמצאת בבר כוכבא 31, פרויקט הגפן, נווה ישראל הרצליה',
  area: 'פרויקט הגפן · נווה ישראל, הרצליה',
  streetAddress: 'בר כוכבא 31, פרויקט הגפן',
  city: 'הרצליה',
  // Opening hours, as listed on the Google Business Profile. Keep the two in sync.
  hours: [
    {
      label: 'ראשון עד חמישי',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '08:30',
      closes: '19:00',
    },
    { label: 'שישי', days: ['Friday'], opens: '08:30', closes: '15:00' },
  ],
  email: 'Chelligalam@gmail.com',
  // UserWay accessibility widget account (same widget as on the Wix site).
  userwayAccount: 'ZcTrFRk48i',
};

// Every WhatsApp button opens with a message that says the client came from the website,
// so bookings from the site are easy to count.
export function whatsappLink(message = 'היי חלי, הגעתי דרך האתר ואשמח לקבוע תור') {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
