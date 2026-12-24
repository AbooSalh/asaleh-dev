import type { ImageMetadata } from 'astro';
import heroPortrait from '../assets/images/hero-portrait-4x5.jpg';
import profileHeadshot from '../assets/images/profile-headshot-1x1.jpg';

export interface PortraitAsset {
  readonly src: ImageMetadata;
  readonly alt: string;
  readonly aspectRatio: string;
}

export const portraits = {
  headshot: {
    src: profileHeadshot,
    alt: 'Ahmed Saleh, backend and systems engineer',
    aspectRatio: '1 / 1',
  },
  hero: {
    src: heroPortrait,
    alt: 'Ahmed Saleh portrait',
    aspectRatio: '4 / 5',
  },
} as const satisfies Record<string, PortraitAsset>;

export type PortraitKey = keyof typeof portraits;
