import type { Media } from './media';
import { base } from './site';

interface EventGroup {
  region: string;
  entries: { title: string; items: Media[] }[];
}

export const events: EventGroup[] = [
  {
    region: 'International',
    entries: [
      { title: 'CoRL 2026', items: [
        { kind: 'image', src: base + 'events/corl-2026/poster-session.jpg', alt: 'Workshop poster session', caption: '' },
        { kind: 'image', src: base + 'events/corl-2026/stage.jpg', alt: 'Conference stage', caption: '' },
        { kind: 'image', src: base + 'events/corl-2026/entrance.jpg', alt: 'Conference entrance', caption: '' },
        { kind: 'image', src: base + 'events/corl-2026/exhibition.jpg', alt: 'Robotics exhibition', caption: '' },
        { kind: 'image', src: base + 'events/corl-2026/badge.jpg', alt: 'Minsu Kim’s CoRL 2026 conference badge', caption: '' },
      ] },
      { title: 'SIGGRAPH 2025', items: [
        { kind: 'image', src: base + 'events/siggraph-2025/demo.jpg', alt: 'Hands-on demonstration', caption: '' },
        { kind: 'image', src: base + 'events/siggraph-2025/booth.jpg', alt: 'Demo station and display', caption: '' },
        { kind: 'image', src: base + 'events/siggraph-2025/badge.jpg', alt: 'Minsu Kim’s SIGGRAPH 2025 badge with the Technical Papers Author ribbon', caption: '' },
      ] },
    ],
  },
  {
    region: 'Domestic',
    entries: [
      { title: 'ROBOTWORLD 2026', items: [
        { kind: 'video', src: base + 'events/robotworld-2026/booth.mp4', poster: base + 'events/robotworld-2026/booth.jpg', caption: 'Operator and humanoid at the booth' },
        { kind: 'youtube', src: 'https://www.youtube.com/shorts/PTf6DQDXAGQ', caption: 'ROBOTWORLD 2026 · YouTube Shorts' },
        { kind: 'image', src: base + 'events/robotworld-2026/vr-box.webp', crop: [64, 288, 1312, 1312, 1440], alt: 'VR operator and humanoid reaching toward a box', caption: '' },
        { kind: 'image', src: base + 'events/robotworld-2026/vr-gesture.webp', crop: [172, 516, 992, 1296, 1440], alt: 'Humanoid extending its arms with the VR operator behind it', caption: '' },
        { kind: 'image', src: base + 'events/robotworld-2026/vr-booth.webp', crop: [1032, 568, 968, 884, 2400], alt: 'Humanoid and VR operator at the ROBROS booth', caption: '' },
        { kind: 'image', src: base + 'events/robotworld-2026/badge.jpg', alt: 'Minsu Kim’s ROBROS exhibitor badge at ROBOTWORLD 2026', caption: '' },
      ] },
      { title: 'KCGS 2025', items: [
        { kind: 'image', src: base + 'awards/kcgs-thesis/award.webp', alt: 'KCGS 2025 Master’s Thesis Award · Honorable Mention', caption: '' },
        { kind: 'image', src: base + 'awards/kcgs-physicsfc/award.webp', alt: 'KCGS 2025 Excellent Paper Award · PhysicsFC', caption: '' },
        { kind: 'image', src: base + 'events/kcgs-2025/badge.jpg', alt: 'Minsu Kim’s KCGS 2025 badge, Hanyang University', caption: '' },
      ] },
      { title: 'KCGS 2024', items: [
        { kind: 'image', src: base + 'events/kcgs-2024/presentation.jpg', alt: 'Conference presentation', caption: '' },
        { kind: 'image', src: base + 'events/kcgs-2024/simulation.jpg', alt: 'Football simulation on screen', caption: '' },
        { kind: 'image', src: base + 'events/kcgs-2024/badge.jpg', alt: 'Minsu Kim’s KCGS 2024 badge, Hanyang University', caption: '' },
      ] },
    ],
  },
];
