import React from 'react';

const Input = ({ 
  className = '', 
  error = false,
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 bg-bg border rounded-md text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all duration-150';
  
  const borderClass = error 
    ? 'border-red-500 focus:border-red-500' 
    : 'border-primary/40 focus:border-accent';

  const classes = `${baseClasses} ${borderClass} ${className}`;

  return (
    <input
      className={classes}
      {...props}
    />
  );
};

export default Input;