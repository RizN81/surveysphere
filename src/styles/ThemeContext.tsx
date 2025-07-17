// context/ThemeContext.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { AppSettings } from '../utility/AppSettings';

// constants/theme.ts
export const LightTheme = {
  mode: 'light',
  colors: {
    background: '#ffffff',
    text: '#000000',
    primary: '#0A84FF',
  },
};

export const DarkTheme = {
  mode: 'dark',
  colors: {
    background: '#000000',
    text: '#ffffff',
    primary: '#0A84FF',
  },
};

export const ThemeContext = createContext({
  theme: LightTheme,
  isDarkTheme: false,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const sysScheme = useColorScheme();
  const [theme, setTheme] = useState(
    sysScheme === 'dark' ? DarkTheme : LightTheme,
  );

  // Load saved choice (if any)
  useEffect(() => {
    AsyncStorage.getItem('themeMode').then(saved => {
      if (saved === 'dark') setTheme(DarkTheme);
      if (saved === 'light') setTheme(LightTheme);
    });
  }, []);

  // React to system changes when the user has chosen “system”
  useEffect(() => {
    AppSettings.getThemeMode().then(saved => {
      if (!saved) setTheme(sysScheme === 'dark' ? DarkTheme : LightTheme);
    });
  }, [sysScheme]);

  const toggleTheme = (mode?: 'light' | 'dark' | 'system') => {
    const next =
      mode === 'system'
        ? sysScheme === 'dark'
          ? DarkTheme
          : LightTheme
        : mode === 'dark'
        ? DarkTheme
        : LightTheme;

    setTheme(next);
    AppSettings.setThemeMode(mode ?? next.mode ?? 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
