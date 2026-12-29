import type { SVGProps } from 'react';

export default function ErrorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" {...props}>
      <g fill="none" fillRule="evenodd">
        <circle cx="10" cy="10" r="10" fill="currentColor" />
        <path className="fill-peach" d="M11 14v2H9v-2h2zm0-9v7H9V5h2z" />
      </g>
    </svg>
  );
}
