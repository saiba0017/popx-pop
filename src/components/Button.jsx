import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', onClick, disabled, className = '' }) => {
  // variants: 'primary', 'secondary', 'disabled'
  let currentVariant = disabled ? 'disabled' : variant;
  
  return (
    <button 
      className={`popx-btn popx-btn-${currentVariant} ${className}`} 
      onClick={onClick} 
      disabled={disabled || currentVariant === 'disabled'}
    >
      {children}
    </button>
  );
};

export default Button;
