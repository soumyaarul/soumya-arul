import React, { useEffect, useRef, useState } from 'react';

export default function CountUp({ value, decimals = 0, duration = 1200 }) {
  const ref = useRef(null);
  const target = parseFloat(value) || 0;
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplay(decimals > 0 ? target.toFixed(decimals) : String(Math.round(target)));
      return;
    }

    let started = false;
    let rafId;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            const startTime = performance.now();
            const tick = (now) => {
              const t = Math.min(1, (now - startTime) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              const current = target * eased;
              setDisplay(
                decimals > 0 ? current.toFixed(decimals) : String(Math.round(current))
              );
              if (t < 1) {
                rafId = requestAnimationFrame(tick);
              }
            };
            rafId = requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, decimals, duration]);

  return <span ref={ref}>{display}</span>;
}
