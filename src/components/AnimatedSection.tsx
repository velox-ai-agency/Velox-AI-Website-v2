import React, { ReactNode } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
  rootMargin?: string;
  as?: keyof React.JSX.IntrinsicElements;
  id?: string;
}

/**
 * AnimatedSection wrapper that uses IntersectionObserver to trigger
 * a luxurious, high-performance 'fade-in-up' entrance animation
 * when the section scrolls into the viewport.
 */
export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className = '',
  delayMs = 0,
  threshold = 0.08,
  rootMargin = '0px 0px -60px 0px',
  id,
}) => {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({
    threshold,
    rootMargin,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      id={id}
      style={{
        transitionDelay: `${delayMs}ms`,
      }}
      className={`reveal-fade-up ${isVisible ? 'is-revealed' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
