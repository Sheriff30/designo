import type { SVGProps } from 'react';

export default function ChevronIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="7" height="10" viewBox="0 0 7 10" aria-hidden="true" {...props}>
      <path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" fillRule="evenodd" />
    </svg>
  );
}
