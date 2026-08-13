import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * LoadingSpinner component to show during API fetching
 * @param {Object} props - Component props
 * @param {string} props.message - Optional message to display
 */
const LoadingSpinner = ({ message = 'Fetching weather data...' }) => (
  <div className="loading-spinner fade-in">
    <Loader2 className="spinner-icon" size={48} />
    <p>{message}</p>
  </div>
);

export default LoadingSpinner;
