// src/locales/types.ts

/**
 * ZenUI 国际化语言包接口
 *
 * 设计决策：
 * - 使用 TypeScript 接口强制所有语言包结构一致。
 * - 按组件划分命名空间，避免 key 冲突。
 * - 支持插值变量（如 `{count}`），使用模板字符串替换。
 */
export interface ZenUILocale {
  /** 语言代码，遵循 BCP 47 标准 */
  code: 'zh-CN' | 'en-US';

  /** 通用文案 */
  common: {
    confirm: string;
    cancel: string;
    close: string;
    loading: string;
    noData: string;
    reset: string;
    submit: string;
  };

  /** Button 组件 */
  Button: {
    loadingText: string;
  };

  /** Input 组件 */
  Input: {
    clear: string;
    showPassword: string;
    hidePassword: string;
    placeholder: string;
    labelSearch: string;
    labelPassword: string;
    contentClearable: string;
  };

  /** Modal 组件 */
  Modal: {
    closeButtonAriaLabel: string;
    title: string;
    cancel: string;
    confirm: string;
    bodyI18n: string;
    bodyAriaLabel: string;
    rtlTitle: string;
    rtlBody: string;
  };

  /** Form 组件 */
  Form: {
    optional: string;
    required: string;
    validating: string;
    submitFailed: string;
    labelName: string;
    labelEmail: string;
    placeholderName: string;
    placeholderEmail: string;
    submit: string;
    reset: string;
    i18nHint: string;
    rtlHint: string;
  };

  /** Table 组件 */
  Table: {
    emptyText: string;
    loadingText: string;
    sortAsc: string;
    sortDesc: string;
  };

  /** DatePicker 组件 */
  DatePicker: {
    placeholder: string;
    clear: string;
    today: string;
    monthNames: string[];
    weekDayNames: string[];
    weekDayNamesShort: string[];
    /** 日期显示格式函数 */
    formatDisplay: (date: Date) => string;
  };
}
