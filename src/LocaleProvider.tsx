// src/LocaleProvider.tsx
import React, { createContext, useContext, useState } from 'react';
import { ZenUILocale } from './locales/types';
import { zhCN, enUS } from './locales';

/**
 * 支持的语言类型
 * 设计决策：使用联合类型确保类型安全。
 */
export type LocaleCode = 'zh-CN' | 'en-US';

/**
 * RTL 语言列表
 * 阿拉伯语、希伯来语等需要从右到左布局。
 * 当前中英文都不是 RTL 语言，但架构上预留支持。
 */
const RTL_LOCALES: LocaleCode[] = [];

interface LocaleContextValue {
  locale: ZenUILocale;
  localeCode: LocaleCode;
  /** 是否为 RTL 模式 */
  isRTL: boolean;
  /** 文本方向 */
  direction: 'ltr' | 'rtl';
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

/**
 * 获取国际化上下文的 Hook
 *
 * 设计决策：
 * 这是行业通用方案：所有组件通过 useLocale 获取翻译文本。
 * 如果未包裹 LocaleProvider，默认使用中文。
 */
export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    // 默认回退到中文（非严格模式，方便独立使用组件）
    return {
      locale: zhCN,
      localeCode: 'zh-CN',
      isRTL: false,
      direction: 'ltr',
    };
  }
  return context;
}

// 语言包映射
const localeMap: Record<LocaleCode, ZenUILocale> = {
  'zh-CN': zhCN,
  'en-US': enUS,
};

export interface LocaleProviderProps {
  /** 语言代码 */
  locale?: LocaleCode;
  /** 子节点 */
  children: React.ReactNode;
}

/**
 * 国际化提供者组件
 *
 * 设计决策：
 * - 与 ThemeProvider 分离，关注点单一。
 * - 自动设置 document.dir 属性，与 RTL 布局联动。
 * - 提供 isRTL 和 direction 供组件内部使用。
 * - 使用独立的 locale state 确保 localeCode 变化时强制重渲染。
 */
const LocaleProvider: React.FC<LocaleProviderProps> = ({
  locale: localeCode = 'zh-CN',
  children,
}) => {
  // 使用独立 state 确保 locale 变化时强制重渲染
  const [localeState, setLocaleState] = useState<LocaleCode>(() => localeCode);

  // 同步外部 locale prop 到内部 state
  React.useEffect(() => {
    setLocaleState(localeCode);
  }, [localeCode]);

  const locale = localeMap[localeState];
  const isRTL = RTL_LOCALES.includes(localeState);
  const direction = isRTL ? 'rtl' : 'ltr';

  // 同步 document.dir（影响浏览器原生行为，如滚动条位置）
  React.useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = localeState;
  }, [direction, localeState]);

  // 直接返回新对象，确保每次 locale 变化时触发重渲染
  const contextValue: LocaleContextValue = {
    locale,
    localeCode: localeState,
    isRTL,
    direction,
  };

  return <LocaleContext.Provider value={contextValue}>{children}</LocaleContext.Provider>;
};

export default LocaleProvider;
