import React, { useEffect, useRef, useState } from 'react';
import FishSVG from './FishSVG';
import { Coral1, Coral2, Coral3, SeaGrass, Starfish } from './CoralDecor';
import { useTasks } from '../context/TaskContext';

// Floating bubble component
const Bubble = ({ style }) => (
  <div style={{
    position: 'absolute',
    borderRadius: '50%',
    border: '1px solid rgba(255,255,255,0.4)',
    background: 'rgba(255,255,255,0.06)',
    animation: 'floatUp 8s ease-in infinite',
    ...style
  }} />
);

// Individual animated fish in the ocean
const FishInOcean = ({ task, isLeaving, onClick }) => {
  const initialDx = (Math.random() - 0.5) * 0.08;
  const [flip, setFlip] = useState(initialDx < 0);
  const animRef = useRef();
  
  // Use pure refs for fast-changing values to bypass 60 FPS React renders!
  const posRef = useRef({ 
    x: task.position?.x || (20 + Math.random() * 60), 
    y: task.position?.y || (20 + Math.random() * 60), 
    dx: initialDx, 
    dy: (Math.random() - 0.5) * 0.04 
  });
  const containerRef = useRef(null);

  useEffect(() => {
    if (isLeaving) return; // let CSS handle leaving animation
    let frame = 0;
    const animate = () => {
      frame++;
      let { x, y, dx, dy } = posRef.current;

      x += dx;
      y += dy;

      let oldDx = dx;

      // Bounce off walls
      if (x < 5 || x > 88) { dx = -dx; }
      if (y < 15 || y > 78) { dy = -dy; }

      // Slightly randomize every ~120 frames
      if (frame % 120 === 0) {
        dx += (Math.random() - 0.5) * 0.02;
        dy += (Math.random() - 0.5) * 0.02;
        dx = Math.max(-0.12, Math.min(0.12, dx));
        dy = Math.max(-0.06, Math.min(0.06, dy));
      }

      // Only re-render if the direction specifically changes
      if ((oldDx >= 0 && dx < 0) || (oldDx < 0 && dx >= 0)) {
        setFlip(dx < 0);
      }

      posRef.current = { x, y, dx, dy };

      // Direct DOM manipulation to avoid layout thrashing and jittery React renders
      if (containerRef.current) {
        containerRef.current.style.left = `${x}%`;
        containerRef.current.style.top = `${y}%`;
      }

      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [isLeaving]);

  const size = task.fishSize || 1;
  const isOverdue = size > 1.1 && task.status !== 'done';

  const labelStyle = {
    position: 'absolute',
    top: '-22px',
    left: '50%',
    transform: 'translateX(-50%)',
    whiteSpace: 'nowrap',
    fontSize: `${Math.max(9, 11 * Math.min(size, 1.5))}px`,
    fontFamily: "'Nunito', sans-serif",
    fontWeight: 700,
    color: 'rgba(255,255,255,0.92)',
    textShadow: '0 1px 4px rgba(0,50,80,0.5)',
    pointerEvents: 'none',
    letterSpacing: '0.02em',
    maxWidth: '120px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    background: 'rgba(0,60,100,0.3)',
    padding: '2px 6px',
    borderRadius: '10px',
    backdropFilter: 'blur(4px)',
  };

  const containerStyle = {
    position: 'absolute',
    left: `${posRef.current.x}%`,
    top: `${posRef.current.y}%`,
    transform: 'translate(-50%, -50%)',
    cursor: 'pointer',
    transition: 'transform 0.1s ease',
    zIndex: 10,
    animation: isLeaving ? 'fishSwimAway 2.8s ease-in forwards' : `fishWobble ${2 + Math.random()}s ease-in-out infinite`,
  };

  return (
    <div ref={containerRef} style={containerStyle} onClick={() => onClick(task)}>
      <div style={{ position: 'relative' }}>
        <span style={labelStyle}>{task.title}</span>
        <FishSVG
          color={task.color}
          size={size}
          flipped={flip}
          style={{ transition: 'width 0.5s, height 0.5s' }}
        />
        {isOverdue && (
          <div style={{
            position: 'absolute',
            top: '-8px',
            right: '-4px',
            background: '#E8856A',
            color: 'white',
            borderRadius: '50%',
            width: '18px',
            height: '18px',
            fontSize: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            boxShadow: '0 2px 6px rgba(232,133,106,0.5)'
          }}>!</div>
        )}
      </div>
    </div>
  );
};

const OceanCanvas = ({ onFishClick }) => {
  const { tasks, leavingFish } = useTasks();
  const [bubbles] = useState(() =>
    [...Array(12)].map((_, i) => ({
      id: i,
      size: 4 + Math.random() * 12,
      left: Math.random() * 95,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
    }))
  );

  const activeTasks = tasks.filter(t => t.status !== 'done' || leavingFish.includes(t._id));

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      zIndex: 0,
      background: 'linear-gradient(180deg, #B8E0F0 0%, #7EC8E3 15%, #4AABCC 35%, #2E8BAD 60%, #1A6B8A 80%, #0E4F6B 100%)',
    }}>
      {/* Light rays */}
      <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '40%', opacity: 0.15, pointerEvents: 'none' }}>
        {[10, 25, 40, 55, 70, 85].map((x, i) => (
          <path
            key={i}
            d={`M${x}% 0 L${x - 8}% 100% L${x + 8}% 100% Z`}
            fill="white"
            opacity={0.3 + (i % 3) * 0.1}
          />
        ))}
      </svg>

      {/* Bubbles */}
      {bubbles.map(b => (
        <Bubble key={b.id} style={{
          width: b.size,
          height: b.size,
          left: `${b.left}%`,
          bottom: '15%',
          animationDelay: `${b.delay}s`,
          animationDuration: `${b.duration}s`,
        }} />
      ))}

      {/* Fish */}
      {activeTasks.map(task => (
        <FishInOcean
          key={task._id}
          task={task}
          isLeaving={leavingFish.includes(task._id)}
          onClick={onFishClick}
        />
      ))}

      {/* Ocean floor */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '18%',
      }}>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          style={{ position: 'absolute', top: '-2px', left: 0, width: '100%', height: '60px' }}
        >
          <path
            d="M0,60 C180,20 360,100 540,60 C720,20 900,100 1080,60 C1260,20 1360,80 1440,60 L1440,120 L0,120 Z"
            fill="#D4B896"
            opacity="0.7"
          />
          <path
            d="M0,80 C200,40 400,110 600,75 C800,40 1000,110 1200,75 C1300,55 1380,90 1440,80 L1440,120 L0,120 Z"
            fill="#C4A882"
            opacity="0.6"
          />
        </svg>

        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"
          style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '120px', overflow: 'visible' }}>

          <Coral1 color="#E8A598" x={80} y={40} scale={0.9} />
          <Coral2 color="#C8A0D4" x={200} y={45} scale={0.8} />
          <Coral3 color="#A0C8B4" x={320} y={50} scale={0.75} />
          <SeaGrass color="#7BBF9F" x={420} y={30} scale={0.7} />
          <Coral1 color="#F4C57A" x={520} y={42} scale={0.85} />
          <Coral2 color="#A8C8E8" x={650} y={48} scale={0.7} />
          <SeaGrass color="#8ECFB0" x={760} y={35} scale={0.65} />
          <Coral3 color="#E8C8A0" x={860} y={45} scale={0.8} />
          <Coral1 color="#B8D8E8" x={980} y={40} scale={0.9} />
          <Starfish color="#F4C57A" x={1100} y={85} scale={0.8} />
          <Coral2 color="#D4A0B8" x={1180} y={46} scale={0.75} />
          <SeaGrass color="#7BBF9F" x={1280} y={32} scale={0.7} />
          <Coral3 color="#98C8D4" x={1370} y={48} scale={0.8} />
          <Starfish color="#E8C07A" x={300} y={88} scale={0.6} />
          <Starfish color="#F0A898" x={700} y={90} scale={0.5} />
        </svg>
      </div>

      {activeTasks.length === 0 && (
        <div style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          color: 'rgba(255,255,255,0.7)',
          pointerEvents: 'none',
        }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>🌊</div>
          <p style={{
            fontFamily: "'Lora', serif",
            fontSize: '18px',
            fontStyle: 'italic',
            textShadow: '0 2px 8px rgba(0,50,80,0.4)',
          }}>The ocean is calm... Add a task to release a fish!</p>
        </div>
      )}
    </div>
  );
};

export default OceanCanvas;
