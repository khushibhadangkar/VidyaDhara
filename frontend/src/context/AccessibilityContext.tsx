'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type FontSize = 'normal' | 'large' | 'xlarge';
export type ContrastMode = 'normal' | 'high';

interface AccessibilityContextType {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  contrast: ContrastMode;
  setContrast: (mode: ContrastMode) => void;
  toggleContrast: () => void;
  skipToContent: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSizeState] = useState<FontSize>('normal');
  const [contrast, setContrastState] = useState<ContrastMode>('normal');

  useEffect(() => {
    // Load from localStorage if available
    const savedFontSize = localStorage.getItem('vidyadhara_font_size') as FontSize;
    const savedContrast = localStorage.getItem('vidyadhara_contrast') as ContrastMode;

    if (savedFontSize && ['normal', 'large', 'xlarge'].includes(savedFontSize)) {
      setFontSize(savedFontSize);
    }
    if (savedContrast && ['normal', 'high'].includes(savedContrast)) {
      setContrast(savedContrast);
    }
  }, []);

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
    document.documentElement.setAttribute('data-font-size', size);
    localStorage.setItem('vidyadhara_font_size', size);
  };

  const setContrast = (mode: ContrastMode) => {
    setContrastState(mode);
    document.documentElement.setAttribute('data-contrast', mode);
    localStorage.setItem('vidyadhara_contrast', mode);
  };

  const toggleContrast = () => {
    const nextMode = contrast === 'normal' ? 'high' : 'normal';
    setContrast(nextMode);
  };

  const skipToContent = () => {
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.setAttribute('tabindex', '-1');
      mainEl.focus();
      mainEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AccessibilityContext.Provider
      value={{
        fontSize,
        setFontSize,
        contrast,
        setContrast,
        toggleContrast,
        skipToContent,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}
