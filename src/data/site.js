// Central contact data, music, videos, events and photos – edit here, not in
// components. The texts of the website live in src/i18n/cs.js and en.js.
//
// A title that differs between the languages can be written as
// { cs: 'Meditace', en: 'Meditation' } instead of a plain string.

export const CONTACT = {
  email: 'mmmarta.duo@gmail.com',
  phone: '+420774867166',
  phoneDisplay: '+420 774 867 166',
  instagram: 'https://www.instagram.com/mmmarta.duo',
  instagramHandle: '@mmmarta.duo',
  youtube: 'https://www.youtube.com/@Marta_duo',
};

export const TRACKS = [
  { title: 'Libertango – Astor Piazzolla', src: '/audio/Libertango.mp3' },
  { title: "Gangsta's Paradise", src: '/audio/gangsta.mp3' },
  { title: 'Bach – Air', src: '/audio/Bach.mp3' },
  { title: { cs: 'Meditace', en: 'Meditation' }, src: '/audio/Meditace.mp3' },
];

export const VIDEOS = [
  { id: 'COL8SuTmpj8', title: 'Passacaglia – G. F. Händel / J. Halvorsen (Marta Duo)' },
  { id: 'PgxO3QGwbm4', title: "Gangsta's Paradise (Marta Duo cover)" },
];

// Path to the repertoire PDF in /public (e.g. '/files/marta-duo-repertoar.pdf').
// While null, the music page offers to send the repertoire on request instead.
export const REPERTOIRE_PDF = '/files/marta-duo-repertoar.pdf';

// Upcoming events shown under the gallery. Example:
// {
//   date: '2026-12-12',
//   title: { cs: 'Vánoční koncert', en: 'Christmas concert' },
//   place: 'Hradec Králové',
// }
export const UPCOMING_EVENTS = [];

export const GALLERY = [
  { src: '/images/1.webp', w: 800, h: 533 },
  { src: '/images/2.webp', w: 800, h: 533 },
  { src: '/images/3.webp', w: 800, h: 1200 },
  { src: '/images/4.webp', w: 800, h: 1200 },
  { src: '/images/5.webp', w: 800, h: 1200 },
  { src: '/images/6.webp', w: 800, h: 1200 },
  { src: '/images/8.webp', w: 800, h: 1200 },
  { src: '/images/9.webp', w: 800, h: 1200 },
  { src: '/images/10.webp', w: 800, h: 1200 },
  { src: '/images/11.webp', w: 800, h: 795 },
  { src: '/images/12.webp', w: 800, h: 1198 },
  { src: '/images/13.webp', w: 800, h: 1200 },
  { src: '/images/14.webp', w: 800, h: 1200 },
  { src: '/images/15.webp', w: 800, h: 1200 },
  { src: '/images/16.webp', w: 800, h: 1200 },
  { src: '/images/17.webp', w: 800, h: 1066 },
  { src: '/images/19.webp', w: 800, h: 1199 },
  { src: '/images/20.webp', w: 800, h: 1200 },
  { src: '/images/22.webp', w: 800, h: 1200 },
  { src: '/images/23.webp', w: 800, h: 1200 },
  { src: '/images/24.webp', w: 1050, h: 1400 },
  { src: '/images/25.webp', w: 1050, h: 1400 },
  { src: '/images/26.webp', w: 1050, h: 1400 },
  { src: '/images/27.webp', w: 1050, h: 1400 },
  { src: '/images/28.webp', w: 1400, h: 1050 },
  { src: '/images/29.webp', w: 1050, h: 1400 },
  { src: '/images/30.webp', w: 1050, h: 1400 },
  { src: '/images/31.webp', w: 1050, h: 1400 },
];
