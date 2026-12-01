import { useState, useEffect, useRef } from 'react';

/**
 * High-performance smooth counter hook using requestAnimationFrame and easeOutCubic
 */
export function useCountUp(endValue, { duration = 1800, decimals = 0 } = {}) {
  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime = null;
          const target = typeof endValue === 'number' ? endValue : parseFloat(endValue);

          const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Refined easeOutCubic: fast start, soft architectural deceleration
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = target * easeProgress;

            setDisplayValue(decimals > 0 ? current.toFixed(decimals) : Math.round(current));

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(decimals > 0 ? target.toFixed(decimals) : Math.round(target));
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.15 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [endValue, duration, decimals]);

  return [displayValue, elementRef];
}
