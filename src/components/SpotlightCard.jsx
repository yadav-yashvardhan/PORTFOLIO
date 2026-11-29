import React, { useRef } from 'react';

/**
 * Bento card container with a subtle pointer-tracking border spotlight.
 */
const SpotlightCard = ({ children, className = '', as: Component = 'div', ...props }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default SpotlightCard;
