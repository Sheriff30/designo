import type { SVGProps } from 'react';

export default function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="20" viewBox="0 0 24 20" aria-hidden="true" {...props}>
      <g fill="currentColor" fillRule="evenodd">
        <path d="M0 0h24v4H0zM0 8h24v4H0zM0 16h24v4H0z" />
      </g>
    </svg>
  );
}
