import React, { createContext, useContext, useEffect, useState } from 'react';
import { DarkTheme, LightTheme } from './theme';
import { errorMessage } from '@constants/errorMessage';
import { Appearance, ColorSchemeName } from 'react-native';
import { Themes } from '@enums/ENUM';
import { ThemeMode } from '@types/common';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
  theme: typeof LightTheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // setting a Dark mode as default
  const [themeMode, setThemeMode] = useState<ThemeMode>(Themes.DARK);
  const [theme, setTheme] = useState(Appearance.getColorScheme() === Themes.DARK ? DarkTheme : LightTheme);

  const updateTheme = (mode: ThemeMode, systemTheme: ColorSchemeName) => {
    if (mode === Themes.SYSTEM) {
      setTheme(systemTheme === Themes.DARK ? DarkTheme : LightTheme);
    } else {
      setTheme(mode === Themes.DARK ? DarkTheme : LightTheme);
    }
  };

  useEffect(() => {
    // this will help to listen system theme changes
    const listener = Appearance.addChangeListener(({ colorScheme }) => {
      if (themeMode === Themes.SYSTEM) {
        updateTheme(themeMode, colorScheme);
      }
    });

    // Apply initial theme
    updateTheme(themeMode, Appearance.getColorScheme());

    return () => listener.remove();
  }, [themeMode]);

  const handleSetThemeMode = (mode: ThemeMode) => {
    setThemeMode(mode);
    updateTheme(mode, Appearance.getColorScheme());
  };

  return (
    <ThemeContext.Provider value={{ theme, setThemeMode: handleSetThemeMode, themeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

// hook for using the theme
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error(errorMessage.THEME_ERROR);
  }
  return context;
};
