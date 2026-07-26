'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const onDown = () => setClicked(true);
    const onUp = () => setClicked(false);

    const onEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON'|| target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('magnetic-btn')
      ) {
        setHovered(true);
      }
    };

    const onLeave = () => setHovered(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    // Faster lerp factor: 0.22 (was 0.12) — snappier ring follow
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }
      ringPos.current.x = lerp(ringPos.current.x, pos.current.x, 0.22);
      ringPos.current.y = lerp(ringPos.current.y, pos.current.y, 0.22);
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      {/* Dot — sharp square */}
      <div
        ref={dotRef}
        style={{
          width: clicked ? 5 : hovered ? 10 : 7,
          height: clicked ? 5 : hovered ? 10 : 7,
          background: hovered ? '#E8720A' : '#1A1A1A',
          borderRadius: hovered ? '50%' : '1px',
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'width 0.12s ease, height 0.12s ease, background 0.15s ease, border-radius 0.15s ease',
          willChange: 'transform',
          mixBlendMode: 'difference',
        }}
      />
      {/* Ring — thin, fast */}
      <div
        ref={ringRef}
        style={{
          width: clicked ? 24 : hovered ? 48 : 36,
          height: clicked ? 24 : hovered ? 48 : 36,
          border: hovered ? '1.5px solid rgba(232,114,10,0.8)' : '1px solid rgba(26,26,26,0.35)',
          borderRadius: hovered ? '50%' : '2px',
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: 0.8,
          willChange: 'transform',
          transition: 'width 0.18s ease, height 0.18s ease, border-color 0.15s ease, border-radius 0.15s ease',
        }}
      />
    </div>
  );
}