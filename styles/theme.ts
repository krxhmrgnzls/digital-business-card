// FilPass Design System - Color Tokens
// Based on Figma Design System

export const colors = {
  // Primary - Indigo
  indigo: {
    900: '#1A1B4B',
    800: '#21226B',
    700: '#2D3282',
    600: '#303282',
    500: '#3D3E99',
    400: '#5758AD',
    300: '#8283C5',
    200: '#B3B4DB',
    100: '#DDDDEF',
    50: '#EEEFF7',
  },

  // Blue
  blue: {
    700: '#1E40AF',
    600: '#2563EB',
    500: '#3B82F6',
    400: '#60A5FA',
    300: '#93C5FD',
    200: '#BFDBFE',
    100: '#DBEAFE',
    50: '#EFF6FF',
  },

  // Neutrals - Cool Gray
  coolGray: {
    900: '#111827',
    800: '#1F2937',
    700: '#374151',
    600: '#4B5563',
    500: '#6B7280',
    400: '#9CA3AF',
    300: '#D1D5DB',
    200: '#E5E7EB',
    100: '#F3F4F6',
    50: '#F9FAFB',
  },

  // Supporting - Red (Error / Danger)
  red: {
    700: '#B91C1C',
    600: '#DC2626',
    500: '#EF4444',
    100: '#FEE2E2',
    50: '#FEF2F2',
  },

  // Supporting - Green (Success)
  green: {
    700: '#15803D',
    600: '#16A34A',
    500: '#22C55E',
    100: '#DCFCE7',
    50: '#F0FDF4',
  },

  // Supporting - Yellow (Warning)
  yellow: {
    700: '#A16207',
    600: '#CA8A04',
    500: '#EAB308',
    100: '#FEF9C3',
    50: '#FEFCE8',
  },

  // Background
  background: '#F7F7F8',
  white: '#FFFFFF',
  modalOverlay: 'rgba(17, 24, 39, 0.6)',
};

// Button style tokens
export const buttonStyles = {
  primary: {
    bg: colors.indigo[700],
    bgHover: colors.indigo[800],
    text: '#FFFFFF',
  },
  secondary: {
    bg: '#FFFFFF',
    bgHover: colors.coolGray[50],
    text: colors.coolGray[700],
    border: colors.coolGray[300],
  },
  danger: {
    bg: colors.red[600],
    bgHover: colors.red[700],
    text: '#FFFFFF',
  },
  approve: {
    bg: colors.green[600],
    bgHover: colors.green[700],
    text: '#FFFFFF',
  },
};

// Sidebar tokens
export const sidebarStyles = {
  width: '240px',
  collapsedWidth: '64px',
  activeBg: colors.indigo[700],
  activeText: '#FFFFFF',
  inactiveText: colors.coolGray[600],
  hoverBg: colors.coolGray[100],
};
