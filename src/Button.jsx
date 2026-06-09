import React from 'react';
import PropTypes from 'prop-types';

export const Button = ({ variant, label, disabled, ...props }) => {
  const baseStyles = 'font-sans font-medium transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-kinetik-primary/50 cursor-pointer';
  
  const variants = {
    primary: 'bg-kinetik-primary text-kinetik-bg rounded-kinetik-md px-5 py-2.5 hover:bg-opacity-90 hover:shadow-kinetik-glow disabled:bg-kinetik-elevated disabled:text-kinetik-text-muted disabled:cursor-not-allowed',
    secondary: 'bg-kinetik-surface text-kinetik-text-main border border-kinetik-elevated rounded-kinetik-md px-5 py-2.5 hover:bg-kinetik-elevated disabled:opacity-50 disabled:cursor-not-allowed',
    tertiary: 'bg-transparent text-kinetik-text-main font-mono text-sm hover:text-kinetik-primary px-3 py-2'
  };

  return (
    <button
      type="button"
      className={`${baseStyles} ${variants[variant]}`}
      disabled={disabled}
      {...props}
    >
      {label}
    </button>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'tertiary']),
  label: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
};

Button.defaultProps = {
  variant: 'primary',
  disabled: false,
  onClick: undefined,
};