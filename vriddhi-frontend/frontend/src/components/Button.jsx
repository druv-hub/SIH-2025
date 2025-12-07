import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyle = 'px-6 py-3 font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 hover:scale-105 active:scale-95';
  const styles = {
    primary: 'bg-primary text-primary-foreground hover:opacity-90 focus:ring-primary shadow-lg hover:shadow-xl hover:shadow-[var(--color-primary)]/20',
    secondary: 'bg-secondary text-secondary-foreground hover:opacity-90 focus:ring-[var(--color-secondary)]',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground focus:ring-primary',
    ghost: 'bg-transparent text-foreground hover:bg-muted focus:ring-[var(--color-muted)]',
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default Button;
