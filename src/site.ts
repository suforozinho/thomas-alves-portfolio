import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Everything personal on the site lives here, so it can be checked in one place.
 */
export const site = {
  name: 'Thomas Alves',
  role: 'Front-end developer',
  location: 'Ibiraçu, Brazil',
  timeZone: 'UTC−3',
  positioning:
    'Front-end developer in Brazil (UTC−3), building React and TypeScript products with full-stack range, available for remote contract work with international teams.',
  description:
    'Thomas Alves, front-end developer in Brazil (UTC−3). React and TypeScript products with full-stack range, available for remote contract work with international teams.',
  // Vercel builds refuse to run if this is ever set back to an @example.com placeholder.
  email: 'thomasdota@gmail.com',
  linkedin: 'https://www.linkedin.com/in/thomas-alves-614840161/',
  github: 'https://github.com/suforozinho',
  /** Path of the CV in public/. Links to it only appear once the file exists. */
  cvPath: '/thomas-alves-cv.pdf',
} as const;

export const hasCv = existsSync(join(process.cwd(), 'public', site.cvPath));

if (process.env.VERCEL && site.email.endsWith('@example.com')) {
  throw new Error('src/site.ts: set your real email address before building for production.');
}
