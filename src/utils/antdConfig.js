// Ant Design React 19 compatibility configuration
import { version } from 'react';

// Suppress React 19 compatibility warnings for Ant Design
if (version.startsWith('19')) {
  const originalConsoleWarn = console.warn;
  console.warn = function(...args) {
    const message = args[0];
    
    // Filter out known Ant Design React 19 compatibility warnings
    if (
      typeof message === 'string' && 
      (
        message.includes('[antd: compatible] antd v5 support React is 16 ~ 18') ||
        message.includes('[Ant Design CSS-in-JS]') ||
        message.includes('You are registering a cleanup function after unmount')
      )
    ) {
      return; // Suppress these specific warnings
    }
    
    // Let other warnings through
    originalConsoleWarn.apply(console, args);
  };
}

// Export a no-op function to ensure the file is processed
export const initAntdCompatibility = () => {
  // This function ensures the file is loaded and executed
};