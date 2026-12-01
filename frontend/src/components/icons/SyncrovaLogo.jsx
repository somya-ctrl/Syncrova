import React from "react";

export const SyncrovaIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Upper synchronized channel arc */}
    <path
      d="M7 10.5C7 7.46 9.46 5 12.5 5H16.5C17.88 5 19 6.12 19 7.5C19 8.88 17.88 10 16.5 10H14.5"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Lower synchronized channel arc */}
    <path
      d="M17 13.5C17 16.54 14.54 19 11.5 19H7.5C6.12 19 5 17.88 5 16.5C5 15.12 6.12 14 7.5 14H9.5"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Central Nova spark */}
    <circle cx="12" cy="12" r="2.2" fill="#fb923c" />
  </svg>
);

export const SyncrovaLogo = ({
  iconSize = 18,
  badgeClassName = "w-8 h-8 rounded-lg",
  textClassName = "text-lg sm:text-xl",
}) => (
  <span className="inline-flex items-center gap-2.5 group">
    <span
      className={`${badgeClassName} bg-white/[0.06] border border-white/15 group-hover:border-orange-400/50 group-hover:bg-white/[0.1] flex items-center justify-center text-white shadow-[0_0_16px_rgba(255,255,255,0.08)] transition-all duration-300`}
    >
      <SyncrovaIcon
        size={iconSize}
        className="transition-transform duration-300 group-hover:scale-105"
      />
    </span>
    <span
      className={`${textClassName} font-bold tracking-tight text-white group-hover:text-neutral-200 transition-colors`}
    >
      Syncrova
    </span>
  </span>
);

export default SyncrovaLogo;
