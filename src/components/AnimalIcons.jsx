import React from 'react';

export function RabbitIllustration({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Ears */}
      <ellipse cx="32" cy="20" rx="5.5" ry="14" transform="rotate(-10 32 20)" fill="#a7f3d0" />
      <ellipse cx="32" cy="20" rx="2.6" ry="9" transform="rotate(-10 32 20)" fill="#34d399" fillOpacity="0.6" />
      <ellipse cx="44" cy="19" rx="5.5" ry="14" transform="rotate(10 44 19)" fill="#d1fae5" />
      <ellipse cx="44" cy="19" rx="2.6" ry="9" transform="rotate(10 44 19)" fill="#10b981" fillOpacity="0.5" />
      {/* Tail */}
      <circle cx="57" cy="53" r="6" fill="#ecfdf5" />
      {/* Body */}
      <ellipse cx="42" cy="51" rx="16" ry="13" fill="#d1fae5" />
      {/* Head */}
      <circle cx="33" cy="37" r="11" fill="#ecfdf5" />
      {/* Eye & Nose */}
      <circle cx="29" cy="35" r="2" fill="#064e3b" />
      <circle cx="28.3" cy="34.3" r="0.6" fill="#ffffff" />
      <ellipse cx="23" cy="38" rx="2" ry="1.5" fill="#fb7185" />
      {/* Paws */}
      <ellipse cx="31" cy="63" rx="6" ry="3.2" fill="#a7f3d0" />
      <ellipse cx="47" cy="63" rx="6" ry="3.2" fill="#a7f3d0" />
    </svg>
  );
}

export function FoxIllustration({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Bushy Tail */}
      <path
        d="M52 53C64 53 70 43 68 34C61 36 56 41 51 47Z"
        fill="#f97316"
      />
      <path d="M64 36C67 35 68 35 68 34C69 38 67 42 64 44C62 41 62 38 64 36Z" fill="#fff7ed" />
      {/* Body */}
      <ellipse cx="42" cy="51" rx="15" ry="12" fill="#ea580c" />
      <ellipse cx="38" cy="53" rx="8" ry="8" fill="#fed7aa" />
      {/* Ears */}
      <polygon points="24,29 21,13 33,24" fill="#f97316" />
      <polygon points="25,26 23,17 30,24" fill="#431407" />
      <polygon points="39,24 45,12 46,29" fill="#ea580c" />
      <polygon points="41,24 44,16 44,26" fill="#431407" />
      {/* Head */}
      <path d="M20 35C20 27 28 23 36 24C44 25 48 31 46 39C44 45 34 46 26 43C22 41 20 38 20 35Z" fill="#fb923c" />
      {/* Cheeks */}
      <path d="M21 38C25 37 29 39 31 44C26 44 22 42 21 38Z" fill="#fff7ed" />
      <path d="M45 39C41 37 37 39 35 44C40 44 44 42 45 39Z" fill="#fff7ed" />
      {/* Eyes & Nose */}
      <circle cx="28" cy="34" r="2" fill="#0f172a" />
      <circle cx="38" cy="34" r="2" fill="#0f172a" />
      <circle cx="33" cy="41" r="2.2" fill="#0f172a" />
      {/* Legs */}
      <rect x="30" y="59" width="4.5" height="7" rx="2" fill="#9a3412" />
      <rect x="46" y="59" width="4.5" height="7" rx="2" fill="#9a3412" />
    </svg>
  );
}
