import React, { useEffect, useRef, useState } from 'react';

export default function AnimatedReveal({ 
  children, 
  className = '', 
  delay = 0, 
  direction = 'up',
  threshold = 0.1 
}) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '0px 0px -30px 0px' }
    );

    if (domRef.current) {
      observer.observe(domRef.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  const getMotionClass = () => {
    if (isVisible) return 'opacity-100 translate-y-0 translate-x-0 scale-100';
    if (direction === 'up') return 'opacity-0 translate-y-7';
    if (direction === 'down') return 'opacity-0 -translate-y-7';
    if (direction === 'left') return 'opacity-0 translate-x-7';
    if (direction === 'right') return 'opacity-0 -translate-x-7';
    return 'opacity-0 scale-95';
  };

  return (
    <div
      ref={domRef}
      style={{ 
        transitionDuration: '750ms',
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' 
      }}
      className={`transition-all ${getMotionClass()} ${className}`}
    >
      {children}
    </div>
  );
}
