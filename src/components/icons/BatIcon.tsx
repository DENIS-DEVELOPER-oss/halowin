import type { SVGProps } from "react";

export function BatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4.5a2.5 2.5 0 0 0-5 0V10c0 .7.5 1.4 1.2 1.4h7.6c.7 0 1.2-.7 1.2-1.4V4.5a2.5 2.5 0 0 0-5 0z" />
      <path d="M12 11.5v3" />
      <path d="M10.5 14.5h3" />
      <path d="M7 10c-1.7 0-3 1.3-3 3v1c0 .6.4 1 1 1h2" />
      <path d="M17 10c1.7 0 3 1.3 3 3v1c0 .6-.4 1-1 1h-2" />
    </svg>
  );
}
