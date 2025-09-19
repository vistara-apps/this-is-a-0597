import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '', 
  disabled = false,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-accent/50';
  
  const variants = {
    primary: 'bg-accent text-bg hover:bg-accent/90 disabled:bg-accent/50',
    secondary: 'bg-primary text-textPrimary hover:bg-primary/90 disabled:bg-primary/50',
    outline: 'border border-primary/40 text-textPrimary hover:bg-primary/20 disabled:opacity-50',
    destructive: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-400'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button
      className={classes}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;