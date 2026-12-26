import { base } from './site';
import type { Media } from './media';
import { name } from './profile';
import { gmtDemo } from './projects';

function figure(file: string, caption: string): Extract<Media, {kind: 'image'}> {
  return {kind: 'image', src: base + file, alt: caption, caption};
}

export interface Publication {
  thumbnail?: Extract<Media, {kind: 'image' | 'youtube'}>;
  abstract?: string;
  poster?: { pdf: string; image: string };
  media: [Media, ...Media[]];
  id: string;
  title: string;
  authors: string[];
  type: string;
  venue: string;
  links: Record<string, string>;
}

const physicsVideo = 'https://www.youtube.com/watch?v=dSfW8EvV5CA';
const physicsFastForward = 'https://www.youtube.com/watch?v=OQjIdFQ0g20';

export const international: Publication[] = [
  {
    id: 'corl-2026',
    thumbnail: gmtDemo,
    abstract: 'We studied why a humanoid that tracked recorded motions in simulation struggled to follow live VR commands. We trained a policy directly on about an hour of motion captured with PICO devices, adding noise to the commands during training. Neither additional retargeted motions nor teacher–student training consistently improved live tracking. To address cable entanglement and irregular action timing, we switched to wireless VR and ran inference onboard. Operators used the system on multiple IGRIS-C robots to walk, balance, and handle objects.',
    poster: { pdf: base + 'publications/corl-2026/poster.pdf', image: base + 'publications/corl-2026/poster.webp' },
    media: [
      figure('publications/corl-2026/figure-1.webp', 'Fig. 1 · Deployment challenges and design decisions'),
      figure('publications/corl-2026/figure-2.webp', 'Fig. 2 · Wireless connection and onboard computation'),
      figure('publications/corl-2026/figure-3.webp', 'Fig. 3 · Punching, box handling and squatting'),
    ],
    title: 'From Motion Tracking to Real-World Operation: Sim-to-Real Design Lessons for Humanoid Whole-Body Teleoperation',
    authors: [name, 'Hokyun Lee', 'Hyunjun Choi', 'Daegyu Lim'],
    type: 'CoRL 2026 Workshop',
    venue: 'CoRL 2026 Workshop on Sim-to-Real-to-Field: The Science of Transfer · Late-Breaking Track',
    links: {
      OpenReview: 'https://openreview.net/forum?id=q8wVmZ67qV',
      Project: 'https://daegyulim.github.io/whole-body-teleoperation',
      Workshop: 'https://sim2real2field-corl26.github.io/',
    },
  },
  {
    id: 'physicsfc',
    thumbnail: {kind: 'image', src: base + 'publications/physicsfc/thumbnail.gif', alt: 'Simulated player dribbling and shooting', caption: 'PhysicsFC'},
    abstract: 'PhysicsFC lets users control a simulated football player as it moves, traps the ball, dribbles, and kicks. Each skill has its own policy that generates latent inputs for a shared physics-based motion model. A finite state machine selects the active policy. To make transitions smoother, we train each policy from states the player can reach while performing another skill. We evaluate individual skills and transitions quantitatively and demonstrate interactive play in scenarios ranging from give-and-go passes to full 11-on-11 matches.',
    poster: { pdf: base + 'publications/physicsfc/poster.pdf', image: base + 'publications/physicsfc/poster.webp' },
    media: [
      {kind: 'youtube', src: physicsFastForward, caption: 'SIGGRAPH 2025 · Fast Forward'},
      {kind: 'youtube', src: physicsVideo, caption: 'PhysicsFC · Full video'},
    ],
    title: 'PhysicsFC: Learning User-Controlled Skills for a Physics-Based Football Player Controller',
    authors: [name, 'Eunho Jung', 'Yoonsang Lee'],
    type: 'SIGGRAPH 2025',
    venue: 'ACM Transactions on Graphics · Vol. 44, No. 4 · SIGGRAPH 2025',
    links: {
      'DOI 10.1145/3731425': 'https://doi.org/10.1145/3731425',
      arXiv: 'https://arxiv.org/abs/2504.21216',
      Project: 'https://cgrhyu.github.io/publications/2025-physicsfc.html',
      'Fast Forward': physicsFastForward,
      'Full video': physicsVideo,
      Code: 'https://github.com/dongdong2222/PhysicsFC',
    },
  },
];

const matchingDemo = figure('publications/latent-matching/demo-1.gif', 'Gamepad control of the simulated humanoid · Demo 1');

export const domestic: Publication[] = [
  {
    id: 'dribble',
    media: [
      figure('publications/dribble/demo.gif', 'Gamepad-controlled dribbling in simulation'),
      figure('publications/dribble/figure-1.webp', 'Fig. 1 · Simulated dribbling sequence'),
    ],
    title: 'Learning Football Dribble Skills for Physics Based Character',
    authors: [name, 'Yoonsang Lee'],
    type: 'KCGS 2024',
    venue: 'KCGS 2024 Annual Conference · pp. 55–56',
    links: {
      PDF: 'https://gitcgr.hanyang.ac.kr/publications/domestic/2024-kcgs-dribble.pdf',
      DBpia: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11866014',
    },
  },
  {
    id: 'latent-matching',
    thumbnail: matchingDemo,
    media: [
      figure('publications/latent-matching/figure-2.webp', 'Fig. 2 · Latent matching architecture'),
      figure('publications/latent-matching/figure-1.webp', 'Fig. 1 · Motion embedding model'),
      matchingDemo,
      figure('publications/latent-matching/demo-2.gif', 'Gamepad control of the simulated humanoid · Demo 2'),
      figure('publications/latent-matching/demo-3.gif', 'Simulated humanoid changing direction · Demo 3'),
    ],
    title: 'Latent Matching for Simulated Humanoid Control',
    authors: [name, 'Yoonsang Lee'],
    type: 'KCGS 2024',
    venue: 'KCGS 2024 Annual Conference · pp. 42–43',
    links: {
      PDF: 'https://gitcgr.hanyang.ac.kr/publications/domestic/2024-kcgs-latent-matching.pdf',
    },
  },
];
