import React from "react";

export interface VloopLogoProps {
  size?: number;
  glow?: boolean;
  className?: string;
}

export function VloopLogo({ size = 42, glow = true, className = "" }: VloopLogoProps) {
  const gradientId = React.useId().replace(/:/g, "");

  return (
    <span
      className={`vloop-logo ${className}`.trim()}
      style={{
        width: size,
        height: size,
        boxShadow: glow ? "0 0 22px rgba(0, 212, 255, 0.24)" : "none",
      }}
      role="img"
      aria-label="VLOOP"
    >
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="8" y1="10" x2="58" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--vloop-accent-cyan)" />
            <stop offset=".55" stopColor="var(--vloop-accent-violet)" />
            <stop offset="1" stopColor="var(--vloop-accent-care)" />
          </linearGradient>
        </defs>
        <path
          d="M8 13 23 47c2.3 5.2 9.1 5.2 11.7 0l8-16.5c4-8.2 14.2-9.4 18.1-2.1 3.8 7.1-1.8 16.2-9.8 16.2-4.3 0-7.7-2.5-11.5-6.4L25.2 24.1c-5.1-5.1-13.2-3.8-16.1 2.4"
          stroke={`url(#${gradientId})`}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="13" r="3.5" fill="var(--vloop-accent-gold)" />
      </svg>
    </span>
  );
}
