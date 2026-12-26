import { events } from './events';
export { base } from './site';
const titles = {
  projects: 'Projects',
  publications: 'Publications',
  events: 'Events',
  awards: 'Awards',
} as const;
export type Topic = keyof typeof titles;

export const topics = (Object.keys(titles) as Topic[])
  .filter(slug => slug !== 'events' || events.some(group => group.entries.some(entry => entry.items.length)))
  .map(slug => ({ slug, title: titles[slug] }));
