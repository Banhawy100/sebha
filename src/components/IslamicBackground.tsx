import React from 'react';

export const IslamicBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-radial from-stone-900 via-emerald-950 to-[#041d16]">
      {/* Subtle Islamic 8-pointed star pattern background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.045] text-amber-300"
        xmlns="http://www.w3.org/2000/svg"
        width="80"
        height="80"
        fill="currentColor"
      >
        <pattern
          id="islamic-star-pattern"
          x="0"
          y="0"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          {/* Central 8-pointed star motif */}
          <g transform="translate(40,40)">
            <polygon points="0,-16 4.7,-4.7 16,0 4.7,4.7 0,16 -4.7,4.7 -16,0 -4.7,-4.7" />
            <polygon
              points="0,-16 4.7,-4.7 16,0 4.7,4.7 0,16 -4.7,4.7 -16,0 -4.7,-4.7"
              transform="rotate(45)"
            />
            <circle cx="0" cy="0" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
          </g>
          {/* Corner elements */}
          <g transform="translate(0,0)">
            <polygon points="0,-8 2.3,-2.3 8,0 2.3,2.3 0,8 -2.3,2.3 -8,0 -2.3,-2.3" />
          </g>
          <g transform="translate(80,0)">
            <polygon points="0,-8 2.3,-2.3 8,0 2.3,2.3 0,8 -2.3,2.3 -8,0 -2.3,-2.3" />
          </g>
          <g transform="translate(0,80)">
            <polygon points="0,-8 2.3,-2.3 8,0 2.3,2.3 0,8 -2.3,2.3 -8,0 -2.3,-2.3" />
          </g>
          <g transform="translate(80,80)">
            <polygon points="0,-8 2.3,-2.3 8,0 2.3,2.3 0,8 -2.3,2.3 -8,0 -2.3,-2.3" />
          </g>
          {/* Intersecting framing lines */}
          <line x1="0" y1="40" x2="80" y2="40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,4" />
          <line x1="40" y1="0" x2="40" y2="80" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,4" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#islamic-star-pattern)" />
      </svg>

      {/* Atmospheric ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
};
