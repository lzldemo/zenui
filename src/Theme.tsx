// src/Theme.tsx
import React, { createContext, useContext, useState, useMemo, useEffect, useCallback } from 'react';
import { semanticTokens } from './styles/tokens/semantic';
import { tokensToCssVariables } from './styles/tokens/css-variables';
import LocaleProvider, { LocaleCode, LocaleProviderProps } from './LocaleProvider';

type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
  mode: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const getCssVariableString = (mode: ThemeMode): string => {
  const baseTokens = JSON.parse(JSON.stringify(semanticTokens)) as {
    colors: {
      text: string;
      textSecondary: string;
      background: string;
      backgroundSecondary: string;
      border: string;
      [key: string]: string;
    };
    [key: string]: any;
  };

  let tokens = baseTokens;

  if (mode === 'dark') {
    tokens = {
      ...baseTokens,
      colors: {
        ...baseTokens.colors,
        text: '#F9FAFB',
        textSecondary: '#9CA3AF',
        background: '#111827',
        backgroundSecondary: '#1F2937',
        border: '#374151',
      },
    };
  }

  return tokensToCssVariables(tokens as any, 'zen');
};

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultMode?: ThemeMode;
}

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children, defaultMode = 'light' }) => {
  const [mode, setMode] = useState<ThemeMode>(defaultMode);
  const styleElementId = 'zenui-theme-vars';

  // 当外部 defaultMode 变化时同步更新内部 state（支持 Storybook 工具栏实时切换）
  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  useEffect(() => {
    const cssVars = getCssVariableString(mode);
    let styleEl = document.getElementById(styleElementId);

    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleElementId;
      document.head.appendChild(styleEl);
    }

    styleEl.textContent = `:root { ${cssVars} }`;

    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const contextValue = useMemo(() => ({ mode, toggleTheme }), [mode, toggleTheme]);

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};

// Re-export LocaleProvider types
export type { LocaleCode, LocaleProviderProps };

/**
 * ZenUI 全局提供者
 *
 * 整合主题和国际化，一键配置。
 * 内部可以按需扩展：消息通知容器、全局配置等。
 */
export interface AppProviderProps extends LocaleProviderProps {
  /** 默认主题模式 */
  defaultMode?: ThemeMode;
}

export const AppProvider: React.FC<AppProviderProps> = ({
  locale = 'zh-CN',
  defaultMode = 'light',
  children,
}) => {
  return (
    <ThemeProvider defaultMode={defaultMode}>
      <LocaleProvider locale={locale}>{children}</LocaleProvider>
    </ThemeProvider>
  );
};

export default ThemeProvider;
