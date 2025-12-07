import React from 'react';

const Card = ({ children, className }) => {
  return (
    <div className={`bg-card text-card-foreground rounded-xl shadow-lg border border-border p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[var(--color-primary)]/10 hover:-translate-y-1 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
