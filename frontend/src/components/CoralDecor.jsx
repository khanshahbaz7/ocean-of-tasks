import React from 'react';

export const Coral1 = ({ color = '#E8A598', x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M0,60 Q-5,30 0,10 Q5,30 0,60" fill={color} />
    <path d="M0,30 Q-15,20 -20,10 Q-10,20 0,30" fill={color} />
    <path d="M0,25 Q15,15 22,5 Q12,16 0,25" fill={color} />
    <circle cx="0" cy="10" r="4" fill={color} />
    <circle cx="-20" cy="10" r="3" fill={color} />
    <circle cx="22" cy="5" r="3" fill={color} />
    <path d="M-2,20 Q-12,12 -15,5" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="-15" cy="5" r="3" fill={color} />
  </g>
);

export const Coral2 = ({ color = '#C8A0D4', x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {[...Array(7)].map((_, i) => {
      const angle = -60 + i * 20;
      const rad = (angle * Math.PI) / 180;
      const ex = Math.sin(rad) * 40;
      const ey = -Math.cos(rad) * 40;
      return (
        <line
          key={i}
          x1="0" y1="60"
          x2={ex} y2={ey + 60}
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          opacity={0.6 + i * 0.06}
        />
      );
    })}
    {[20, 30, 40, 50].map((yOff, i) => {
      const span = yOff * 0.7;
      return (
        <path
          key={i}
          d={`M${-span},${yOff} Q0,${yOff - 5} ${span},${yOff}`}
          stroke={color} strokeWidth="1.5" fill="none" opacity="0.5"
        />
      );
    })}
    <circle cx="0" cy="60" r="5" fill={color} />
  </g>
);

export const Coral3 = ({ color = '#A0C8B4', x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {[
      { cx: 0, cy: 50, r: 8 },
      { cx: -12, cy: 38, r: 7 },
      { cx: 12, cy: 35, r: 7 },
      { cx: 0, cy: 25, r: 8 },
      { cx: -8, cy: 14, r: 6 },
      { cx: 10, cy: 12, r: 6 },
      { cx: 0, cy: 3, r: 7 },
    ].map((c, i) => (
      <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill={color} opacity="0.85" />
    ))}
    <rect x="-3" y="55" width="6" height="15" rx="3" fill={color} />
  </g>
);

export const SeaGrass = ({ color = '#7BBF9F', x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {[...Array(5)].map((_, i) => {
      const xOff = (i - 2) * 8;
      const ctrl = i % 2 === 0 ? 15 : -15;
      return (
        <path
          key={i}
          d={`M${xOff},70 Q${xOff + ctrl},40 ${xOff + ctrl * 0.5},10`}
          stroke={color}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          opacity="0.8"
        />
      );
    })}
  </g>
);

export const Starfish = ({ color = '#F4C57A', x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {[0, 72, 144, 216, 288].map((angle, i) => {
      const rad = (angle - 90) * Math.PI / 180;
      const ex = Math.cos(rad) * 18;
      const ey = Math.sin(rad) * 18;
      const mx = Math.cos((angle + 36 - 90) * Math.PI / 180) * 8;
      const my = Math.sin((angle + 36 - 90) * Math.PI / 180) * 8;
      return (
        <path
          key={i}
          d={`M0,0 Q${mx * 0.5},${my * 0.5} ${ex},${ey}`}
          stroke={color} strokeWidth="10" fill="none" strokeLinecap="round"
        />
      );
    })}
    <circle cx="0" cy="0" r="7" fill={color} />
    <circle cx="0" cy="0" r="3" fill="white" opacity="0.4" />
  </g>
);
