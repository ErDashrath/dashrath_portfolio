'use client';

import { useEffect, useRef } from 'react';

// Soft glow that follows the pointer. Updates the element directly (no React
// re-render per mouse move) and is skipped on touch devices and reduced motion.
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let x = -1000;
    let y = -1000;
    const paint = () => {
      frame = 0;
      el.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
    };
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = '1';
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => (el.style.opacity = '0');

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-30 h-[600px] w-[600px] opacity-0 transition-opacity duration-300"
      style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)' }}
      aria-hidden="true"
    />
  );
}
