import type { FC } from 'react';

import { cn } from '@utils';

const TURNS = ['rotate-90', '', '-rotate-90'] as const;

/** A drawing on its pale circle. Each circle is shaded from another side. */
export const ArtCircle: FC<{ name: string; turn: number }> = ({ name, turn }) => (
  <span className="relative block size-50.5 shrink-0">
    <img src="/patterns/small.svg" alt="" width="202" height="202" className={cn('absolute inset-0', TURNS[turn % TURNS.length])} />
    <img src={`/art/illustration-${name}.svg`} alt="" width="202" height="202" className="relative" />
  </span>
);
