// Local SEO: city focus used on every service, procedure and condition page.
// TODO: ask the clinic to confirm the list of nearby areas.
import { site } from './site';

export const localCity = `${site.address.city}, ${site.address.state}`;

export const localAreas = [
  'Beaver Falls', 'New Brighton', 'Rochester', 'Monaca', 'Beaver', 'Aliquippa', 'Ambridge',
  'Koppel', 'Ellwood City', 'Patterson Township', 'Chippewa Township', 'Center Township',
  'Moon Township', 'Hopewell Township',
];

export function localFor(topic: string) {
  return {
    city: localCity,
    areas: localAreas,
    eyebrow: 'Nearby area guide',
    title: `${topic} in`,
    text: [
      `Epic Excel Pain Consultants offers ${topic.toLowerCase()} from our office at ${site.address.street} in ${localCity}.`,
      `We welcome patients from ${localAreas.slice(1, 6).join(', ')} and the towns around them. Call ${site.phone} to ask about ${topic.toLowerCase()} and plan your visit.`,
    ],
    mapHref: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${site.address.street}, ${localCity} ${site.address.zip}`)}`,
  };
}
