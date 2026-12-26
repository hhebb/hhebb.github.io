import { base } from './site';
import type { Media } from './media';

interface Award {
  id: string;
  title: string;
  institution: string;
  year: number;
  media: Media[];
}

// Only listed media are shown, in array order.
export const awards: Award[] = [
  {
    title: 'Outstanding Master’s Thesis Award',
    institution: 'Graduate School, Hanyang University',
    year: 2025,
    id: 'hanyang-thesis',
    media: [
      { kind: 'image', src: base + 'awards/hanyang-thesis/award.webp', alt: 'Hanyang University Outstanding Master’s Thesis Award plaque for PhysicsFC', caption: '' },
    ],
  },
  {
    title: 'Master’s Thesis Award (Honorable Mention)',
    institution: 'KCGS Annual Conference',
    year: 2025,
    id: 'kcgs-thesis',
    media: [
      { kind: 'image', src: base + 'awards/kcgs-thesis/award.webp', alt: 'KCGS Honorable Mention certificate for Minsu Kim’s master’s thesis', caption: '' },
    ],
  },
  {
    title: 'Excellent Paper Award (PhysicsFC)',
    institution: 'KCGS Annual Conference',
    year: 2025,
    id: 'kcgs-physicsfc',
    media: [
      { kind: 'image', src: base + 'awards/kcgs-physicsfc/award.webp', alt: 'KCGS Excellent Paper Award certificate for PhysicsFC', caption: '' },
    ],
  },
  {
    title: 'Infineon Special Prize',
    institution: 'Smart Model Car Contest · Team MIE, University of Seoul',
    year: 2017,
    id: 'model-car-2017',
    media: [
      {
        kind: 'image',
        src: base + 'awards/model-car-2017/01.webp',
        alt: 'Infineon Special Prize certificate for Team MIE',
        caption: '',
      },
    ],
  },
];
