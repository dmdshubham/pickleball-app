import React, { createContext, useContext, useState } from 'react';
import { DarkTheme, LightTheme } from './theme';
import { errorMessage } from '@constants/errorMessage';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
  theme: typeof LightTheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // setting a Dark mode as default
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); 
  const theme = isDarkMode ? DarkTheme : LightTheme;

  const toggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error(errorMessage.THEME_ERROR);
  }
  return context;
};
