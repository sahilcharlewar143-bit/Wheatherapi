import React from 'react';
import { Sun, Moon } from 'lucide-react';

/**
 * ThemeToggle component for switching between dark and light modes
 * @param {Object} props - Component props
 * @param {boolean} props.isDarkMode - Current theme state
 * @param {Function} props.toggleTheme - Function to toggle theme
 */
const ThemeToggle = ({ isDarkMode, toggleTheme }) => {
  return (
    <button 
      className={`theme-toggle ${isDarkMode ? 'dark' : 'light'}`} 
      onClick={toggleTheme}
      title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} mode`}
      aria-label={`Switch to ${isDarkMode ? 'Light' : 'Dark'} mode`}
    >
      {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      <span className="toggle-text">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
    </button>
  );
};

export default ThemeToggle;
