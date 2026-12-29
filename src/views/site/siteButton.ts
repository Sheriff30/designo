import { cva } from 'class-variance-authority';

/** The design's button: white on peach, or peach on white, both lighter under the pointer. */
export const siteButton = cva(
  'type-button rounded-button focus-ring hover:bg-peach-soft flex h-14 w-fit min-w-38 cursor-pointer items-center justify-center px-4.5 text-center transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-60',
  { variants: { look: { white: 'text-ink bg-white', peach: 'bg-peach text-white' } }, defaultVariants: { look: 'white' } },
);
