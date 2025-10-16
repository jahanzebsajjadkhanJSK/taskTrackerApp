/**
 * Application Constants
 * Centralized configuration values
 */

/**
 * AsyncStorage Keys
 */
export const STORAGE_KEYS = {
  TASKS: '@TaskTracker:tasks',
  LAST_SYNC: '@TaskTracker:lastSync',
} as const;

/**
 * API Configuration
 */
export const API_CONFIG = {
  BASE_URL: 'https://api.example.com', // Simulated API endpoint
  TIMEOUT: 5000, // 5 seconds
  SYNC_ENDPOINT: '/tasks/sync',
} as const;

/**
 * UI Colors
 */
export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  danger: '#FF3B30',
  warning: '#FF9500',
  background: '#F2F2F7',
  card: '#FFFFFF',
  text: '#000000',
  textSecondary: '#8E8E93',
  border: '#C6C6C8',
  placeholder: '#C7C7CC',
  completed: '#34C759',
  incomplete: '#FF9500',
} as const;

/**
 * Spacing Values (following 8pt grid system)
 */
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

/**
 * Typography
 */
export const TYPOGRAPHY = {
  fontSize: {
    small: 14,
    medium: 16,
    large: 18,
    xlarge: 24,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
} as const;

/**
 * Accessibility
 */
export const ACCESSIBILITY = {
  minTouchSize: 44, // Minimum 44x44 touch target
} as const;

/**
 * Animation Durations
 */
export const ANIMATION = {
  fast: 200,
  normal: 300,
  slow: 500,
} as const;

/**
 * Validation Rules
 */
export const VALIDATION = {
  maxTaskNameLength: 200,
  maxTaskDescriptionLength: 1000,
} as const;
