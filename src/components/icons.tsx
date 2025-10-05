import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1em"
      height="1em"
      {...props}
    >
      <path
        fill="currentColor"
        d="M240 48v160a16 16 0 0 1-16 16H64a8 8 0 0 1-8-8V48a16 16 0 0 1 16-16h152a16 16 0 0 1 16 16Z"
        opacity=".2"
      />
      <path
        fill="currentColor"
        d="M224 24H72a24 24 0 0 0-24 24v176a16 16 0 0 0 16 16h160a24 24 0 0 0 24-24V48a24 24 0 0 0-24-24Zm8 184a8 8 0 0 1-8 8H64a16 16 0 0 1-14.4-22.4l16-32A8 8 0 0 1 72 152h8a8 8 0 0 0 0-16h-8a8 8 0 0 0-6.4 12.8l-16 32A32 32 0 0 0 72 224h160a8 8 0 0 1 8 8Zm0-160v-8a8 8 0 0 1-8 8H72a8 8 0 0 1-8-8V48a8 8 0 0 1 8-8h152a8 8 0 0 1 8 8Z"
      />
    </svg>
  );
}
