import React from 'react';

interface LogoProps {
  showText?: boolean;
  size?: number;
}

export default function Logo({ showText = true, size = 32 }: LogoProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
      {/* Brand Mark (VD Monogram) */}
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* V: checkmark / upward growth direction */}
        <path 
          d="M 22 38 L 41 74 L 55 42" 
          stroke="var(--accent)" 
          strokeWidth="10" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        {/* D: dashboard frame / system container */}
        <path 
          d="M 50 26 L 68 26 C 81 26 81 74 68 74 L 50 74" 
          stroke="currentColor" 
          strokeWidth="10" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
      </svg>

      {/* Brand Typography */}
      {showText && (
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", letterSpacing: "-0.02em", lineHeight: 1.25 }}>
            Vantage Digital
          </div>
          <div style={{ fontSize: 9, color: "var(--text-secondary)", letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 600 }}>
            by Computerbaazi
          </div>
        </div>
      )}
    </div>
  );
}
