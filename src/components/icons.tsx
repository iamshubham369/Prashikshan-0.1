import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      {...props}
    >
        <defs>
            <linearGradient id="book-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: 'rgb(2, 240, 222)', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: 'rgb(0, 158, 253)', stopOpacity: 1 }} />
            </linearGradient>
        </defs>
        <path fill="url(#book-gradient)" d="M18.5,2H5.5C4.1,2,3,3.1,3,4.5v15C3,20.9,4.1,22,5.5,22h13c1.4,0,2.5-1.1,2.5-2.5v-15C21,3.1,19.9,2,18.5,2z M12,4c1.1,0,2,0.9,2,2s-0.9,2-2,2s-2-0.9-2-2S10.9,4,12,4z M19,19H5V5h2.2c-0.1,0.3-0.2,0.6-0.2,1c0,2.8,2.2,5,5,5s5-2.2,5-5c0-0.4-0.1-0.7-0.2-1H19V19z" />
    </svg>
  );
}
