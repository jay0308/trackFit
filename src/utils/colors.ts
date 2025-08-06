// Color utility functions for consistent color usage across the app
export const colors = {
  // Text colors
  text: {
    primary: 'text-gray-800',
    secondary: 'text-gray-700',
    tertiary: 'text-gray-600',
    muted: 'text-gray-500',
    placeholder: 'text-gray-400',
  },
  
  // Brand colors
  primary: {
    main: 'text-blue-500',
    hover: 'text-blue-600',
    light: 'text-blue-100',
    dark: 'text-blue-700',
    bg: 'bg-blue-500',
    bgHover: 'bg-blue-600',
    bgLight: 'bg-blue-100',
    border: 'border-blue-500',
  },
  
  secondary: {
    main: 'text-orange-500',
    hover: 'text-orange-600',
    light: 'text-orange-100',
    bg: 'bg-orange-500',
    bgHover: 'bg-orange-600',
    bgLight: 'bg-orange-100',
    border: 'border-orange-500',
  },
  
  success: {
    main: 'text-green-500',
    light: 'text-green-100',
    dark: 'text-green-700',
    bg: 'bg-green-500',
    bgLight: 'bg-green-100',
    border: 'border-green-500',
  },
  
  warning: {
    main: 'text-yellow-500',
    light: 'text-yellow-100',
    dark: 'text-yellow-600',
    bg: 'bg-yellow-500',
    bgLight: 'bg-yellow-100',
    border: 'border-yellow-500',
  },
  
  error: {
    main: 'text-red-500',
    light: 'text-red-100',
    dark: 'text-red-600',
    bg: 'bg-red-500',
    bgLight: 'bg-red-100',
    border: 'border-red-500',
  },
  
  // UI colors
  border: {
    default: 'border-gray-300',
    hover: 'border-gray-400',
    focus: 'border-blue-500',
  },
  
  card: {
    bg: 'bg-white',
    border: 'border-gray-200',
  },
  
  background: {
    primary: 'bg-white',
    secondary: 'bg-gray-50',
    tertiary: 'bg-gray-100',
  },
};

// Common color combinations
export const colorCombos = {
  // Button variants
  button: {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-orange-500 text-white hover:bg-orange-600',
    outline: 'border border-gray-300 text-gray-700 hover:border-gray-400',
    success: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
  },
  
  // Card styles
  card: {
    default: 'bg-white border border-gray-200',
    elevated: 'bg-white border border-gray-200 shadow-lg',
  },
  
  // Input styles
  input: {
    default: 'border border-gray-300 focus:border-blue-500 focus:ring-2',
    error: 'border border-red-500 focus:border-red-500 focus:ring-2',
  },
};

// Helper function to get color class
export function getColorClass(type: keyof typeof colors, variant?: string): string {
  if (variant) {
    return colors[type][variant as keyof typeof colors[typeof type]] || '';
  }
  return colors[type].main || '';
}
