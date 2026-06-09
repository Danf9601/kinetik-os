import React from 'react';
import PropTypes from 'prop-types';

export const FigmaComponent = ({ title, description, variant }) => {
  return (
    <div
      className={
        `bg-kinetik-surface border border-kinetik-elevated rounded-kinetik-md p-6 flex flex-col gap-4 ${
          variant === 'highlighted' ? 'shadow-kinetik-glow border-kinetik-primary' : ''
        }`
      }
    >
      <h2 className="font-sans text-kinetik-text-main text-xl font-semibold">
        {title}
      </h2>
      <p className="font-sans text-kinetik-text-muted text-sm leading-relaxed">
        {description}
      </p>
      {variant === 'highlighted' && (
        <span className="inline-block self-start bg-kinetik-primary text-kinetik-bg font-mono text-xs font-bold px-3 py-1 rounded-kinetik-sm">
          DESTACADO
        </span>
      )}
    </div>
  );
};

FigmaComponent.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'highlighted']),
};

FigmaComponent.defaultProps = {
  title: 'Título del componente',
  description: 'Descripción de ejemplo para este componente generado desde Figma.',
  variant: 'default',
};