/**
 * Single source of truth for ZIMTA's public details.
 *
 * Anything left as an empty string is hidden on the site (or replaced
 * with a sensible fallback), so fill these in as details are confirmed
 * and every page — header, footer, contact page, SEO tags — updates.
 */
export const SITE = {
  name: "Zimbabwe Teachers' Association",
  shortName: 'ZIMTA',
  founded: 1942,

  /** Public URL of the live site, no trailing slash. TODO: confirm domain. */
  url: 'https://www.zimta.org.zw',

  description:
    "The Zimbabwe Teachers' Association (ZIMTA) is a professional association " +
    'and trade union representing teachers and education personnel across Zimbabwe ' +
    'since 1942.',

  address: {
    building: 'ZIMTA House',
    street: '190 Herbert Chitepo Avenue',
    city: 'Harare',
    country: 'Zimbabwe'
  },

  // TODO: add confirmed contact details. Empty values are hidden.
  phone: '',
  email: '',
  whatsapp: '', // international format, digits only, e.g. 263771234567
  officeHours: '',

  /** Social profiles — only the ones with a URL are shown. */
  social: [
    { label: 'Facebook', url: '', icon: 'f' },
    { label: 'X (Twitter)', url: '', icon: '𝕏' },
    { label: 'YouTube', url: '', icon: '▶' },
    { label: 'LinkedIn', url: '', icon: 'in' }
  ],

  /**
   * Form endpoints. Any service that accepts a JSON POST works
   * (Formspree, Getform, Basin, or the future Spring Boot API).
   * Leave empty to show an offline fallback message instead.
   */
  forms: {
    contact: '',
    membership: '',
    newsletter: ''
  }
};

export const MAP_EMBED_URL =
  'https://www.google.com/maps?q=' +
  encodeURIComponent(
    `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.country}`
  ) +
  '&output=embed';

export const MAP_LINK_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(
    `${SITE.address.building}, ${SITE.address.street}, ${SITE.address.city}`
  );

export const activeSocialLinks = () =>
  SITE.social.filter(link => link.url.length > 0);
