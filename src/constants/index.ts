/**
 * Application Constants
 * Centralized configuration and constant values
 */

// App Configuration
export const APP_CONFIG = {
  name: 'QR Code Scanner & Generator',
  version: '1.0.0',
  description: 'A modern QR code scanner and generator app built with React Native and Expo',
} as const;

// QR Code Configuration
export const QR_CONFIG = {
  apiUrl: 'https://api.qrserver.com/v1/create-qr-code/',
  size: '260x260',
  format: 'png',
  errorCorrectionLevel: 'M',
} as const;

// UI Constants
export const UI_CONSTANTS = {
  colors: {
    primary: '#007AFF',
    secondary: '#4CAF50',
    accent: '#FF6B35',
    background: '#ffffff',
    surface: '#f8f9fa',
    text: '#1a1a1a',
    textSecondary: '#666666',
    border: '#e8ecf0',
    error: '#FF3B30',
    success: '#4CAF50',
    warning: '#FF9800',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 999,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 6,
    },
  },
} as const;

// Camera Configuration
export const CAMERA_CONFIG = {
  barcodeTypes: ['qr', 'pdf417'] as const,
  facing: 'back' as const,
} as const;

// Validation Rules
export const VALIDATION_RULES = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  age: {
    min: 1,
    max: 120,
  },
  name: {
    minLength: 2,
    maxLength: 50,
  },
} as const;

// Storage Keys
export const STORAGE_KEYS = {
  scanHistory: 'scan_history',
  userPreferences: 'user_preferences',
} as const;

// Animation Durations
export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
} as const;
