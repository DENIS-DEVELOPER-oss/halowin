import type { SVGProps } from "react";

export function SpiderIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 12v1" />
      <path d="M12 10V9" />
      <path d="m14 14 1.5 1.5" />
      <path d="M8.5 9.5 7 8" />
      <path d="m10 14-1.5 1.5" />
      <path d="M15.5 9.5 17 8" />
      <path d="M12 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
      <path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
      <path d="M12 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
      <path d="m18 18 1-1" />
      <path d="m5 17 1 1" />
      <path d="m6 6 1-1" />
      <path d="m17 7 1-1" />
    </svg>
  );
}
