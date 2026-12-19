import React from 'react';

export function EcoLogo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ecoShieldBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f2547" />
          <stop offset="100%" stopColor="#061228" />
        </linearGradient>
        <linearGradient id="ecoLeafGrad" x1="16" y1="48" x2="49" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#ecoShieldBg)" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        stroke="url(#ecoLeafGrad)"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      {/* Ecological leaf silhouette */}
      <path
        d="M17 46C17 27 29.5 16 48 16C48 34.5 37 47 18.5 47"
        stroke="url(#ecoLeafGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#10b981"
        fillOpacity="0.12"
      />
      {/* Leaf central vein / cycle trajectory */}
      <path
        d="M17 47C23.5 38.5 31.5 30.5 42.5 22"
        stroke="#6ee7b7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Predator-prey cycle nodes */}
      <circle cx="43.5" cy="21" r="4" fill="#f97316" stroke="#fff7ed" strokeWidth="1.2" />
      <circle cx="22.5" cy="41.5" r="3.5" fill="#10b981" stroke="#ecfdf5" strokeWidth="1.2" />
    </svg>
  );
}
