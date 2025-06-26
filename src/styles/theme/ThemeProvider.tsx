import React, { createContext, useContext, useEffect, useState } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { DarkTheme, LightTheme } from './theme';
import { errorMessage } from '@constants/errorMessage';
import { ThemeMode } from '@types/common';
import { Themes } from '@enums/ENUM';

interface ThemeContextType {
  theme: typeof LightTheme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>(Themes.LIGHT);
  const [theme, setTheme] = useState(
    Appearance.getColorScheme() === 'dark' ? DarkTheme : LightTheme,
  );

  useEffect(() => {
    const updateTheme = () => {
      const systemTheme = Appearance.getColorScheme();
      if (themeMode === Themes.SYSTEM) {
        setTheme(systemTheme === Themes.DARK ? DarkTheme : LightTheme);
      } else {
        setTheme(themeMode === Themes.DARK ? DarkTheme : LightTheme);
      }
    };

    updateTheme();
    const listener = Appearance.addChangeListener(updateTheme);

    return () => listener.remove();
  }, [themeMode]);

  const handleSetThemeMode = (mode: ThemeMode) => {
    setThemeMode(mode);
    const systemTheme = Appearance.getColorScheme();
    setTheme(
      mode === Themes.SYSTEM
        ? systemTheme === Themes.DARK
          ? DarkTheme
          : LightTheme
        : mode === Themes.DARK
          ? DarkTheme
          : LightTheme,
    );
  };

  return (
    <ThemeContext.Provider
      value={{ theme, themeMode, setThemeMode: handleSetThemeMode }}>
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
