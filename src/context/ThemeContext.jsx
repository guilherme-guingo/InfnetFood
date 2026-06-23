import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const theme = {
    isDarkMode,
    colors: {
      background: isDarkMode ? '#1e272e' : '#ffffff',
      text: isDarkMode ? '#d2dae2' : '#2f3640',
      card: isDarkMode ? '#2f3640' : '#f5f6fa',
      border: isDarkMode ? '#485460' : '#dcdde1',
      primary: '#e84118',
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};