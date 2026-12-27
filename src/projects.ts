import { base } from './navigation';
import type { Media } from './media';

interface Project {
  slug: string;
  title: string;
  kind: string;
  period?: string;
  summary: string;
  paragraphs: string[];
  links?: Record<string, string>;
  thumbnail?: Media;
  wideFirst?: boolean;
  media?: Media[];
}

export const gmtDemo = {
  kind: 'youtube',
  src: 'https://youtu.be/zwe2TbnR3iY',
  caption: 'Official released video. Train & operated by me',
} satisfies Media;

export const projects: Project[] = [
  {
    slug: 'fbt',
    thumbnail: { kind: 'image', src: base + 'projects/fbt/walk.gif', alt: 'Humanoid walking alongside its operator', caption: '' },
    title: 'Blind GMT & FBT',
    kind: 'Robotics',
    period: 'Sep 2026 · Public demo',
    summary: 'General Motion Tracker, Full Body Teleoperation with collected in-house motion datas',
    paragraphs: [
      '',
    ],
    media: [
      gmtDemo,
      {
        kind: 'youtube',
        src: 'https://youtu.be/hxxPcG8JLSI?si=iPwH6eaBeUU04Hmk',
        caption: '2026 Chrismas video. Operated by me',
      },
      {
        kind: 'youtube',
        src: 'https://youtu.be/sXCOtbXCFE8?si=lGhDNM_Tizvxi_id',
        caption: 'IGRIS-MAX release video. Train & Operated by me',
      },
      {
        kind: 'video',
        src: base + 'projects/fbt/walk.mp4',
        poster: base + 'projects/fbt/walk.jpg',
        caption: 'Operated by me',
      },
      { kind: 'video', src: base + 'projects/fbt/teleoperation.mp4', poster: base + 'projects/fbt/teleoperation.jpg', caption: 'Operated by me' },
    ],
  },
  {
    slug: 'motion-control',
    thumbnail: { kind: 'image', src: base + 'projects/motion-control/punch.gif', alt: 'Humanoid throwing a punch', caption: '' },
    title: 'Whole Body Motion Tracking Control',
    kind: 'Robotics',
    period: 'May 2026 · Demo',
    summary: 'Single Motion Clip Tracking Policy',
    paragraphs: [
      '',
    ],
    media: [
      {
        kind: 'video',
        src: base + 'projects/motion-control/punch.mp4',
        poster: base + 'projects/motion-control/punch.jpg',
        caption: 'Humanoid punch sequence',
      },
      { kind: 'video', src: base + 'projects/motion-control/kick.mp4', poster: base + 'projects/motion-control/kick.jpg', caption: 'Kick and recovery on a physical humanoid' },
    ],
  },
  {
    slug: 'motion-editor',
    thumbnail: { kind: 'image', src: base + 'projects/motion-editor/pose.gif', alt: 'A crouching humanoid with 3D pose controls in the motion editor', caption: '' },
    title: 'Motion Editor',
    kind: 'Tool',
    summary: 'A 3D editor for adjusting humanoid poses and previewing motion clips.',
    paragraphs: [
      'I built this editor to prepare motion capture clips for humanoid control. I can adjust a pose with inverse kinematics, interpolate between frames, and replay the result on a 3D robot model before testing it on hardware.',
    ],
    media: [
      { kind: 'video', src: base + 'projects/motion-editor/jump.mp4', poster: base + 'projects/motion-editor/jump.jpg', caption: 'Jump playback from crouch to landing' },
      { kind: 'video', src: base + 'projects/motion-editor/pose.mp4', poster: base + 'projects/motion-editor/pose.jpg', caption: 'Adjusting the torso and feet in a crouched pose' },
      { kind: 'video', src: base + 'projects/motion-editor/playback.mp4', poster: base + 'projects/motion-editor/playback.jpg', caption: 'Reviewing individual frames of a motion clip' },
      { kind: 'video', src: base + 'projects/motion-editor/walk.mp4', poster: base + 'projects/motion-editor/walk.jpg', caption: 'Walking sequence with foot contact markers' },
    ],
  },
  {
    slug: 'static-torque-analysis-tool',
    thumbnail: { kind: 'image', src: base + 'projects/static-torque-analysis-tool/analysis.gif', alt: 'Humanoid with color-coded joint torques', caption: '' },
    media: [
      { kind: 'video', src: base + 'projects/static-torque-analysis-tool/analysis-121155.mp4', poster: base + 'projects/static-torque-analysis-tool/analysis-121155.jpg', caption: 'Standing pose and joint torques' },
      { kind: 'video', src: base + 'projects/static-torque-analysis-tool/analysis-121235.mp4', poster: base + 'projects/static-torque-analysis-tool/analysis-121235.jpg', caption: 'Arm positioning in a crouched stance' },
      { kind: 'video', src: base + 'projects/static-torque-analysis-tool/analysis-121519.mp4', poster: base + 'projects/static-torque-analysis-tool/analysis-121519.jpg', caption: 'Joint torques during pose editing' },
      { kind: 'video', src: base + 'projects/static-torque-analysis-tool/analysis-121752.mp4', poster: base + 'projects/static-torque-analysis-tool/analysis-121752.jpg', caption: 'Squat pose from multiple angles' },
    ],
    title: 'Static Torque Analysis Tool',
    kind: 'Tool',
    summary: 'Static posture torque analysis tool for design and inspect humanoid robot',
    paragraphs: [
      'I built this tool to see what the robot was doing when a joint’s torque changed. Viewing torque curves alongside the motion puts each peak in the context of a particular pose.',
      'For example, during a kick, the same leg can be supporting the body, swinging forward or landing. The timing of a peak distinguishes those phases.',
    ],
  },
  {
    slug: 'physics2d',
    title: '2D Physics Engine',
    kind: 'Personal project',
    period: '2021 · 2023',
    summary: 'Very simple 2D physics engine for simulation and RL train environment',
    paragraphs: [
      'I built a 2D rigid-body simulator in C++ with a Qt and OpenGL viewer. The viewer lets me step through collisions and adjust how many iterations the solver uses for contacts and joints.',
      'I later exposed the simulator to Python with pybind11 and built CartPole and Snake environments for Gymnasium.',
    ],
    media: [
      { kind: 'image', src: base + 'projects/physics2d/chain.gif', alt: 'Linked bodies swinging from a fixed bar', caption: 'Revolute joints' },
      { kind: 'image', src: base + 'projects/physics2d/fall.gif', alt: 'A triangle and a box falling onto a platform', caption: 'Polygon collisions' },
      { kind: 'image', src: base + 'projects/physics2d/cartpole.gif', alt: 'Cart and pole in the C++ viewer', caption: 'CartPole · C++' },
      { kind: 'image', src: base + 'projects/physics2d/snake.gif', alt: 'Articulated snake in the C++ viewer', caption: 'Snake · C++' },
      { kind: 'image', src: base + 'projects/physics2d/gym_cartpole.gif', alt: 'Cart and pole rendered from Python', caption: 'CartPole · Gymnasium' },
      { kind: 'image', src: base + 'projects/physics2d/gym_snake.gif', alt: 'Articulated snake rendered from Python', caption: 'Snake · Gymnasium' },
    ],
    links: { GitHub: 'https://github.com/hhebb/physics2d-restored' },
  },
  {
    slug: 'humanoid-competition',
    wideFirst: true,
    thumbnail: { kind: 'image', src: base + 'projects/humanoid-competition/thumbnail.png', alt: 'Competition robot raising one arm', caption: '' },
    media: [
      { kind: 'image', src: base + 'projects/humanoid-competition/competition-1.jpg', alt: 'Side view of the competition course', caption: 'Side view of the competition course' },
      { kind: 'image', src: base + 'projects/humanoid-competition/competition-2.jpg', alt: 'Humanoid robot on the red and blue platform', caption: 'Humanoid robot on the red and blue platform' },
      { kind: 'image', src: base + 'projects/humanoid-competition/competition-3.jpg', alt: 'Full course viewed from the starting area', caption: 'Full course viewed from the starting area' },
      { kind: 'image', src: base + 'projects/humanoid-competition/competition-4.jpg', alt: 'Cans and barriers along the course', caption: 'Cans and barriers along the course' },
      { kind: 'image', src: base + 'projects/humanoid-competition/competition-5.jpg', alt: 'Robot at the start of the yellow line', caption: 'Robot at the start of the yellow line' },
    ],
    title: 'Humanoid Robot Competition',
    kind: 'Student Project',
    period: 'Sep – Dec 2018',
    summary: 'A humanoid robot competition where robots navigate obstacles to reach a target destination.',
    paragraphs: [''],
  },
  {
    slug: 'model-car-2017',
    title: 'Smart Model Car Contest',
    kind: 'Student Project',
    period: 'Apr – Jul 2017',
    summary: 'Autonomous track following with a microcontroller and various external sensors.',
    paragraphs: [
      '모형차에 센서들을 부착해서 차선을 따라 트랙을 완주하게 하는 대회',
    ],
    media: [
      { kind: 'image', src: base + 'projects/model-car-2017/car.webp', alt: 'Side view of the model car with its raised sensor mount', caption: 'Team MIE’s model car' },
      { kind: 'image', src: base + 'projects/model-car-2017/track.webp', alt: 'Model car taking a bend on the marked course', caption: 'Track test' },
      { kind: 'image', src: base + 'projects/model-car-2017/chassis.webp', alt: 'Top view of the chassis, boards and wiring', caption: 'Onboard electronics' },
      { kind: 'image', src: base + 'projects/model-car-2017/sensors.webp', alt: 'Close-up of the sensor assembly above the front bumper', caption: 'Front sensor assembly' },
      { kind: 'image', src: base + 'awards/model-car-2017/01.webp', alt: 'Team MIE’s Infineon Special Prize certificate', caption: 'Infineon Special Prize · 2017 Smart Model Car Contest' },
    ],
  },
];

export const projectUrl = (slug: string) => base + 'projects/' + slug + '/';

export function projectThumbnail(project: Project) {
  return project.thumbnail ?? project.media?.[0];
}
