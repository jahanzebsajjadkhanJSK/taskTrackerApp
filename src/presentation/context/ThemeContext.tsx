/**
 * Theme Context
 * Provides theme state (light/dark) and toggle functionality
 * Maintains color scheme configuration globally
 */

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { LIGHT_COLORS, DARK_COLORS } from '../../utils/constants';

/**
 * Theme type
 */
export type ThemeMode = 'light' | 'dark';

/**
 * Color scheme type (union of both light and dark)
 */
type ColorScheme = typeof LIGHT_COLORS | typeof DARK_COLORS;

/**
 * Context value interface
 */
interface ThemeContextValue {
  theme: ThemeMode;
  colors: ColorScheme;
  toggleTheme: () => void;
}

/**
 * Provider props
 */
interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Create Context with undefined default
 * Forces usage within Provider
 */
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/**
 * Theme Provider Component
 * Manages theme state and provides color scheme
 *
 * @param children - Child components
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>('light');

  /**
   * Toggle between light and dark theme
   * Memoized to prevent unnecessary re-renders
   */
  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  /**
   * Get color scheme based on current theme
   */
  const colors = theme === 'light' ? LIGHT_COLORS : DARK_COLORS;

  const value: ThemeContextValue = {
    theme,
    colors,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/**
 * Custom hook to access Theme Context
 * Provides theme mode, colors, and toggle function
 *
 * @returns Theme context value
 */
export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};
