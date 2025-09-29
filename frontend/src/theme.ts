export const theme = {
  colors: {
    // Primary colors
    primary: '#3498db',
    primaryHover: '#2980b9',
    primaryActive: '#21618c',
    
    // Secondary colors
    secondary: '#95a5a6',
    secondaryHover: '#7f8c8d',
    secondaryActive: '#6c7b7d',
    
    // Success colors
    success: '#27ae60',
    successLight: '#d5f4e6',
    
    // Error colors
    error: '#e74c3c',
    errorLight: '#fdf2f2',
    errorBorder: '#fecaca',
    
    // Warning colors
    warning: '#f39c12',
    warningLight: '#fef5e7',
    
    // Neutral colors
    text: {
      primary: '#2c3e50',
      secondary: '#7f8c8d',
      light: '#bdc3c7',
      white: '#ffffff',
    },
    
    // Background colors
    background: {
      primary: '#ffffff',
      secondary: '#f5f5f5',
      light: '#f8f9fa',
      dark: '#2c3e50',
    },
    
    // Border colors
    border: {
      light: '#e0e0e0',
      medium: '#ddd',
      dark: '#bdc3c7',
    },
    
    // Form colors
    form: {
      background: '#fafafa',
      focus: '#3498db',
      focusShadow: 'rgba(52, 152, 219, 0.1)',
      error: '#e74c3c',
      errorShadow: 'rgba(231, 76, 60, 0.1)',
    },
  },
  
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    xxl: '24px',
    xxxl: '30px',
    xxxxl: '40px',
  },
  
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
  },
  
  shadows: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px rgba(0, 0, 0, 0.1)',
    lg: '0 4px 8px rgba(0, 0, 0, 0.2)',
    xl: '0 0 20px rgba(0, 0, 0, 0.1)',
  },
  
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1200px',
  },
  
  typography: {
    fontFamily: {
      primary: `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif`,
      mono: `source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace`,
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      md: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      xxl: '1.5rem',
      xxxl: '2rem',
      xxxxl: '2.5rem',
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75',
    },
  },
  
  transitions: {
    fast: '0.2s ease',
    normal: '0.3s ease',
    slow: '0.5s ease',
  },
} as const;

export type Theme = typeof theme;
