// src/index.ts - ZenUI 组件库总入口

// 主题系统
export { default as ThemeProvider } from './Theme';
export { useTheme } from './Theme';

// 国际化系统
export { default as LocaleProvider } from './LocaleProvider';
export { useLocale } from './LocaleProvider';
export type { LocaleCode, LocaleProviderProps, AppProviderProps } from './Theme';
export { AppProvider } from './Theme';

// 基础组件
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';

export { IconBase } from './components/Icon';
export type { IconProps } from './components/Icon';

export { Input } from './components/Input';
export type { InputProps } from './components/Input';

export { Modal } from './components/Modal';
export type { ModalProps } from './components/Modal';

export { Form, FormItem, useForm } from './components/Form';
export type { FormProps, FormInstance, FormItemProps, FormRule } from './components/Form';

export { DatePicker } from './components/DatePicker';
export type { DatePickerProps } from './components/DatePicker';

// 按需导出图标
export {
  SearchIcon,
  CloseIcon,
  ArrowDownIcon,
  CheckIcon,
  InfoIcon,
  WarningIcon,
  CalendarIcon,
  EditIcon,
  DeleteIcon,
  EyeIcon,
} from './components/Icon';

// 类型
export type { ZenUIBaseProps, ComponentSize } from './types';
