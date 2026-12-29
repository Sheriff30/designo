/** What the agency does. Pictures are in `public/projects`, words in `site.json`. */
export const SERVICES = {
  web: ['express', 'transfer', 'photon', 'builder', 'blogr', 'camp'],
  app: ['airfilter', 'eyecam', 'faceit', 'todo', 'loopstudios'],
  graphic: ['change', 'boxed-water', 'science'],
} as const;

export type Service = keyof typeof SERVICES;

export const VALUES = ['passionate', 'resourceful', 'friendly'] as const;

export const OFFICES = [
  { id: 'canada', phone: '+1 253-863-8967', mail: 'contact@designo.co' },
  { id: 'australia', phone: '(02) 6720 9092', mail: 'contact@designo.au' },
  { id: 'united-kingdom', phone: '078 3115 1400', mail: 'contact@designo.uk' },
] as const;
