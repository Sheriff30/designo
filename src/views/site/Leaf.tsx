import type { FC } from 'react';

import { cn } from '@utils';

/** The pale leaf behind a page, on a wide window. */
export const Leaf: FC<{ className: string }> = ({ className }) => (
  <img
    src="/patterns/leaf.svg"
    alt=""
    width="1006"
    height="594"
    className={cn('max-desktop:hidden pointer-events-none absolute -z-10', className)}
  />
);
