export const CLUB_INFO = {
  name: 'FightClub Galați',
  shortName: 'FightClub',
  domain: 'https://fightclubgalati.ro',
  address: 'Strada Saturn 34, 800647 Galați',
  streetAddress: 'Strada Saturn 34',
  city: 'Galați',
  postalCode: '800647',
  phoneDisplay: '0752 960 301',
  phoneHref: 'tel:+40752960301',
  whatsappNumber: '40752960301',
  email: 'contact@fightclubgalati.ro',
  hoursSummary: 'L–V: 07:00–22:00 · S: 07:00–17:00 · D: Închis',
  classesHoursSummary: 'L–V: 08:10 / 16:30–20:30 · S: 08:30–09:30',
  geo: {
    lat: 45.4216877,
    lng: 28.0284345,
  },
  maps: {
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2800.387588551961!2d28.0284345!3d45.4216877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b6dee7c95eb2b9%3A0x648dd10277a8c124!2sFight%20club%20Gala%C8%9Bi!5e0!3m2!1sro!2suk!4v1798023993353!5m2!1sro!2suk',
    placeUrl:
      'https://www.google.com/maps/search/?api=1&query=Fight+club+Galati&query_place_id=ChIJubJeyefetkARJMGodwLRjWQ',
    wazeUrl: 'https://waze.com/ul?ll=45.4216877,28.0284345&navigate=yes',
    reviewUrl:
      'https://search.google.com/local/writereview?placeid=ChIJubJeyefetkARJMGodwLRjWQ',
  },
  socials: {
    facebook: 'https://www.facebook.com/fightclubgl',
    instagram: 'https://www.instagram.com/narcisa_fitness/',
  },
  gmaApp: {
    appStoreUrl: 'https://apps.apple.com/ro/app/gma-gym-management-app/id1496040256',
    googlePlayUrl:
      'https://play.google.com/store/apps/details?id=com.companyname.gma&pcampaignid=web_share',
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Bună! Aș dori mai multe detalii despre abonamentele și clasele de la FightClub Galați.';
  return `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export const CLUB_ADVANTAGES = [
  {
    id: 'aer-purificat',
    title: 'Ventilație cu aer purificat',
    description:
      'Sistem propriu de ventilație și filtrare continuă a aerului — respiri confortabil chiar și la clasele intense.',
  },
  {
    id: 'acces-inteligent',
    title: 'Acces inteligent, fără aglomerație',
    description:
      'Rezervi locul în aplicația GMA și intri organizat, fără cozi la recepție și fără săli supraaglomerate.',
  },
  {
    id: 'aparatura-noua',
    title: 'Sală modernă & echipamente noi',
    description:
      'Zonă dedicată de fitness și studio separat de aerobic, dotate cu echipamente atent întreținute.',
  },
  {
    id: 'incepatori-1630',
    title: 'Clase dedicate începătorilor (16:30)',
    description:
      'În fiecare zi de luni până vineri ai slot special la 16:30, cu ritm progresiv și explicații pas cu pas.',
  },
] as const;

export const GMA_STEPS = [
  {
    step: '01',
    title: 'Alegi abonamentul sau Experience (59 RON)',
    description:
      'Scrie-ne pe WhatsApp sau vino direct la recepție pe Strada Saturn 34 pentru activare rapidă.',
  },
  {
    step: '02',
    title: 'Descarci aplicația GMA',
    description:
      'Primești acces în contul tău GMA de unde vezi orarul actualizat și zilele rămase din abonament.',
  },
  {
    step: '03',
    title: 'Rezervi clasa și vii la antrenament',
    description:
      'Îți blochezi locul la clasa dorită în câteva secunde și intri direct cu sistemul de acces inteligent.',
  },
] as const;
