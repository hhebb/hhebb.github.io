import type { Topic } from './navigation';
import { events } from './events';
import type { Media } from './media';
import { awards } from './awards';
import { projects, projectThumbnail } from './projects';
import { international } from './research';

const fbt = projects.find(project => project.slug === 'fbt');
const event = events.flatMap(group => group.entries).find(entry => entry.items.length);

export const previews: Record<Topic, { media?: Media }> = {
  projects: {
    media: fbt && projectThumbnail(fbt),
  },
  publications: {
    media: international.find(paper => paper.id === 'physicsfc')?.thumbnail,
  },
  events: {
    media: event?.items[0],
  },
  awards: {
    media: awards.find(award => award.id === 'hanyang-thesis')?.media[0],
  },
};
