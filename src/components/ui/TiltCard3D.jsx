import { useRef, useState } from 'react';

/**
 * Frosted glass card with 3D cursor tilt and radial cyan border glow highlight.
 */
export default function TiltCard3D({
  children,
  className = '',
  innerClassName = '',
  maxTilt = 7,
  onClick,
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, hovered: false });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = -(py - 0.5) * maxTilt * 2;

    setTilt({
      rotateX,
      rotateY,
      glowX: px * 100,
      glowY: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, hovered: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${
          tilt.hovered ? 1.015 : 1
        }, ${tilt.hovered ? 1.015 : 1}, 1)`,
        transition: tilt.hovered
          ? 'transform 0.12s ease-out, box-shadow 0.3s ease, border-color 0.3s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease, border-color 0.4s ease',
      }}
      className={`glass-card glow-border-card relative overflow-hidden rounded-2xl will-change-transform ${className}`}
    >
      {/* Dynamic cursor-following cyan spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(6, 182, 212, 0.16), transparent 65%)`,
        }}
      />
      <div className={`relative z-10 h-full ${innerClassName}`}>{children}</div>
    </div>
  );
}
