import { useId } from "react";

type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
};

const iconSizes = {
  sm: "h-8 w-10",
  md: "h-9 w-11",
  lg: "h-11 w-14",
};

const textSizes = {
  sm: "text-[1.15rem]",
  md: "text-[1.35rem]",
  lg: "text-[1.75rem]",
};

export default function Logo({ className = "", size = "sm", showTagline = false }: LogoProps) {
  const uid = useId().replace(/:/g, "");
  const gMain = `mvy-main-${uid}`;
  const gOrbit = `mvy-orbit-${uid}`;
  const gFold = `mvy-fold-${uid}`;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 48 40"
        fill="none"
        className={`${iconSizes[size]} shrink-0 overflow-visible`}
        aria-hidden
      >
        <defs>
          <linearGradient id={gMain} x1="4" y1="30" x2="42" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#a855f7" />
            <stop offset="0.48" stopColor="#6366f1" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient id={gFold} x1="16" y1="8" x2="32" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#c084fc" />
            <stop offset="0.55" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id={gOrbit} x1="2" y1="32" x2="45" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#c084fc" />
            <stop offset="0.5" stopColor="#818cf8" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {/* Sweeping orbital ring behind/around the M */}
        <path
          d="M6.5 29.5C3.2 26.8 6.8 20.5 16.5 15.2C26.4 9.8 37.8 6.5 41.8 9.2C45.3 11.6 40.8 17.8 31.2 23.1C21.6 28.4 10.2 32.3 6.5 29.5Z"
          stroke={`url(#${gOrbit})`}
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Ribbon M body (transparent background, works on light & dark) */}
        <path
          d="M9.5 29.5L13.2 13.8C13.9 10.9 17.5 10.2 19.3 12.6L24 18.9L28.7 12.6C30.5 10.2 34.1 10.9 34.8 13.8L38.5 29.5"
          stroke={`url(#${gMain})`}
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner ribbon depth highlight */}
        <path
          d="M15.4 12.6C16.8 11.3 18.4 11.7 19.6 13.3L24 19.2L28.4 13.3C29.6 11.7 31.2 11.3 32.6 12.6"
          stroke={`url(#${gFold})`}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />

        {/* Orbiting node */}
        <circle cx="38.5" cy="7.5" r="2.7" fill={`url(#${gOrbit})`} />

        {/* 4-point star sparkle under center dip, theme-adaptive via currentColor */}
        <path
          d="M24 23.6L24.95 26.05L27.4 27L24.95 27.95L24 30.4L23.05 27.95L20.6 27L23.05 26.05Z"
          className="fill-white"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className={`${textSizes[size]} font-semibold tracking-[-0.03em] text-white`}>
          M<span className="relative inline-block">i<span aria-hidden className="absolute left-1/2 top-[0.06em] h-[0.17em] w-[0.17em] -translate-x-1/2 rounded-full bg-violet" /></span>travy<span className="text-gradient font-bold">a</span>
        </span>
        {showTagline && (
          <span className="mt-1.5 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.26em] text-fog">
            <span>Build</span>
            <span className="h-1 w-1 rounded-full bg-violet" />
            <span>Automate</span>
            <span className="h-1 w-1 rounded-full bg-cyan" />
            <span>Innovate</span>
          </span>
        )}
      </span>
    </span>
  );
}
