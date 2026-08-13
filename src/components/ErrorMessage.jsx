import React from 'react';
import { AlertCircle, XCircle } from 'lucide-react';

/**
 * ErrorMessage component to display errors
 * @param {Object} props - Component props
 * @param {string} props.message - Error message to display
 * @param {Function} props.onClose - Function to close the error message
 */
const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="error-message fade-in">
      <AlertCircle className="error-icon" size={24} />
      <div className="error-content">
        <h4>Error Occurred</h4>
        <p>{message}</p>
      </div>
      <button 
        className="error-close" 
        onClick={onClose}
        aria-label="Close error message"
      >
        <XCircle size={20} />
      </button>
    </div>
  );
};

export default ErrorMessage;
