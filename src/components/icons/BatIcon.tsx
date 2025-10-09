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
      <path d="M12.48 4.2a.5.5 0 0 0-.96 0l-2.05 4.8a.5.5 0 0 0 .45.69h1.77a.5.5 0 0 1 .45.69l-1.63 3.8a.5.5 0 0 0 .45.69h3.04a.5.5 0 0 0 .45-.69l-1.63-3.8a.5.5 0 0 1 .45-.69h1.77a.5.5 0 0 0 .45-.69z" />
      <path d="M16 14a3 3 0 0 0 3 3h1" />
      <path d="M5 17h1a3 3 0 0 0 3-3" />
      <path d="M11 20.5a3.5 3.5 0 0 1-7 0" />
      <path d="M13 20.5a3.5 3.5 0 0 0 7 0" />
    </svg>
  );
}
