import React from 'react';

const FishSVG = ({ color, size = 1, flipped = false, style }) => {
  return (
    <div style={{
      width: 60 * size,
      height: 40 * size,
      transform: `scaleX(${flipped ? -1 : 1})`,
      ...style
    }}>
      <svg width="100%" height="100%" viewBox="0 0 100 60" style={{ filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.3))' }}>
        {/* Tail */}
        <path d="M 20 30 L 0 10 L 0 50 Z" fill={color} opacity="0.8" />
        {/* Body */}
        <ellipse cx="55" cy="30" rx="40" ry="22" fill={color} />
        {/* Eye */}
        <circle cx="75" cy="22" r="4" fill="white" />
        <circle cx="76" cy="22" r="2" fill="black" />
        {/* Fin */}
        <path d="M 45 8 Q 55 0 65 15 Q 55 20 45 8" fill="rgba(255,255,255,0.4)" />
      </svg>
    </div>
  );
};

export default FishSVG;
