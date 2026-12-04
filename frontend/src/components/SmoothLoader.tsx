import React, { useEffect, useRef } from 'react';
import { animate } from 'animejs';

interface SmoothLoaderProps {
  size?: number;
}

export const SmoothLoader: React.FC<SmoothLoaderProps> = ({ size = 14 }) => {
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animation = animate(ring, {
      rotate: '1turn',
      duration: 900,
      ease: 'linear',
      loop: true
    });

    return () => {
      animation.revert();
    };
  }, []);

  return (
    <span
      className="smooth-loader"
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
    >
      <span ref={ringRef} className="smooth-loader-ring" />
    </span>
  );
};
