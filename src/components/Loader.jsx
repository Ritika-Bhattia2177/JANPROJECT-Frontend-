import React from 'react';
import '../styles/Loader.css';

/**
 * Reusable Loading Spinner Component
 * 
 * @param {Object} props
 * @param {string} props.size - Size of spinner: 'small', 'medium', 'large' (default: 'medium')
 * @param {string} props.type - Spinner type: 'spinner', 'dots', 'pulse', 'bars' (default: 'spinner')
 * @param {string} props.message - Optional loading message
 * @param {boolean} props.fullScreen - Show as fullscreen overlay (default: false)
 * @param {string} props.color - Custom color (default: primary color)
 * @param {boolean} props.inline - Display inline instead of centered (default: false)
 */
const Loader = ({ 
  size = 'medium', 
  type = 'spinner', 
  message = 'Loading...', 
  fullScreen = false,
  color = '',
  inline = false 
}) => {
  const containerClass = `
    loader-container 
    ${fullScreen ? 'loader-fullscreen' : ''} 
    ${inline ? 'loader-inline' : ''}
  `.trim();

  const sizeClass = `loader-${size}`;
  const colorStyle = color ? { borderTopColor: color, borderColor: `${color}30` } : {};

  const renderSpinner = () => {
    switch (type) {
      case 'dots':
        return (
          <div className={`loader-dots ${sizeClass}`}>
            <div className="dot" style={color ? { backgroundColor: color } : {}}></div>
            <div className="dot" style={color ? { backgroundColor: color } : {}}></div>
            <div className="dot" style={color ? { backgroundColor: color } : {}}></div>
          </div>
        );
      
      case 'pulse':
        return (
          <div className={`loader-pulse ${sizeClass}`}>
            <div className="pulse-ring" style={color ? { borderColor: color } : {}}></div>
            <div className="pulse-ring" style={color ? { borderColor: color } : {}}></div>
            <div className="pulse-core" style={color ? { backgroundColor: color } : {}}></div>
          </div>
        );
      
      case 'bars':
        return (
          <div className={`loader-bars ${sizeClass}`}>
            <div className="bar" style={color ? { backgroundColor: color } : {}}></div>
            <div className="bar" style={color ? { backgroundColor: color } : {}}></div>
            <div className="bar" style={color ? { backgroundColor: color } : {}}></div>
            <div className="bar" style={color ? { backgroundColor: color } : {}}></div>
          </div>
        );
      
      case 'spinner':
      default:
        return (
          <div 
            className={`loader-spinner ${sizeClass}`}
            style={colorStyle}
          ></div>
        );
    }
  };

  return (
    <div className={containerClass}>
      <div className="loader-content">
        {renderSpinner()}
        {message && <p className="loader-message">{message}</p>}
      </div>
    </div>
  );
};

export default Loader;
