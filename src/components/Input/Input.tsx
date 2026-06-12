// src/components/Input/Input.tsx
import React, { forwardRef, useId, useMemo } from 'react';
import styles from './Input.module.css';
import { ZenUIBaseProps, ComponentSize } from '../../types';
import { useLocale } from '../../LocaleProvider';

/**
 * Input 组件的视觉变体
 * - outline: 标准边框样式（默认）
 * - filled: 灰色背景填充样式
 * - borderless: 无边框样式，适合表格内编辑等场景
 */
type InputVariant = 'outline' | 'filled' | 'borderless';

/**
 * Input 组件支持的 HTML 输入类型
 * 不包含 'file' 等需要特殊处理的类型
 */
type InputType = 'text' | 'password' | 'email' | 'number' | 'tel' | 'url' | 'search';

/**
 * Input 组件 Props 定义
 *
 * 设计决策：
 * 使用 Omit 排除原生 'size' 和 'type' 属性，因为我们需要用自定义的组件规格覆盖它们。
 * 这是组件库开发中的行业通用做法，确保类型安全且 API 清晰。
 */
export interface InputProps
  extends
    ZenUIBaseProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'prefix'> {
  /** 输入框视觉变体 */
  variant?: InputVariant;
  /** 输入框尺寸 */
  size?: ComponentSize;
  /** 输入类型，默认 'text' */
  type?: InputType;
  /** 是否处于错误状态 */
  error?: boolean;
  /** 错误提示信息。设置后会同时激活 error 状态并显示提示文字 */
  errorMessage?: string;
  /** 标签文本。会自动生成关联的 <label> 元素 */
  label?: string;
  /** 辅助说明文本 */
  helperText?: string;
  /** 前置图标或元素 */
  prefix?: React.ReactNode;
  /** 后置图标或元素 */
  suffix?: React.ReactNode;
  /** 输入框前附加的标签文本，如 "https://" */
  addonBefore?: string;
  /** 输入框后附加的标签文本，如 ".com" */
  addonAfter?: string;
  /** 是否撑满父容器宽度 */
  block?: boolean;
}

/**
 * ZenUI 的 Input 组件。
 *
 * 设计决策：
 * - 通过 Omit 排除冲突的原生属性，再重新定义，确保类型绝对安全。
 * - 自动生成 id 和关联 label，满足无障碍基本要求。
 * - error 状态自动设置 aria-invalid 和 aria-describedby。
 * - 支持 prefix/suffix 和 addonBefore/addonAfter 两组扩展能力，覆盖常见业务场景。
 */
const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const { locale } = useLocale();

  const {
    variant = 'outline',
    size = 'md',
    type = 'text',
    error = false,
    errorMessage,
    label,
    helperText,
    prefix,
    suffix,
    addonBefore,
    addonAfter,
    block = false,
    className,
    style,
    disabled,
    readOnly,
    id: externalId,
    placeholder,
    ...rest
  } = props;

  // 使用 locale 中的默认 placeholder（如果未传入）
  const finalPlaceholder = placeholder || locale.Input.placeholder;

  // 自动生成唯一 ID，用于 label 和 aria-describedby 的关联
  const autoId = useId();
  const inputId = externalId || autoId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  // 计算最终的 error 状态
  const hasError = error || !!errorMessage;

  // 组装最外层容器的样式类名
  const wrapperClassNames = useMemo(() => {
    const classes = [
      styles.inputWrapper,
      block ? styles['inputWrapper--block'] : '',
      hasError ? styles['inputWrapper--error'] : '',
      disabled ? styles['inputWrapper--disabled'] : '',
      className || '',
    ];
    return classes.filter(Boolean).join(' ');
  }, [block, hasError, disabled, className]);

  // 组装输入框本身的样式类名
  const inputClassNames = useMemo(() => {
    const classes = [
      styles.input,
      styles[`input--${variant}`],
      styles[`input--${size}`],
      hasError ? styles['input--error'] : '',
      prefix ? styles['input--hasPrefix'] : '',
      suffix ? styles['input--hasSuffix'] : '',
    ];
    return classes.filter(Boolean).join(' ');
  }, [variant, size, hasError, prefix, suffix]);

  // 描述区域的 ID（用于 aria-describedby）
  const describedBy = useMemo(() => {
    const ids: string[] = [];
    if (hasError && errorMessage) ids.push(errorId);
    if (helperText && !hasError) ids.push(helperId);
    return ids.length > 0 ? ids.join(' ') : undefined;
  }, [hasError, errorMessage, helperText, errorId, helperId]);

  // 核心输入元素
  const inputElement = (
    <div className={styles.inputInner}>
      {prefix && <span className={styles.inputPrefix}>{prefix}</span>}
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={inputClassNames}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={hasError}
        aria-describedby={describedBy}
        placeholder={finalPlaceholder}
        {...rest}
      />
      {suffix && <span className={styles.inputSuffix}>{suffix}</span>}
    </div>
  );

  return (
    <div className={wrapperClassNames} style={style}>
      {/* 标签 */}
      {label && (
        <label htmlFor={inputId} className={styles.inputLabel}>
          {label}
        </label>
      )}

      {/* 带 addon 的输入框区域 */}
      {addonBefore || addonAfter ? (
        <div className={styles.inputGroup}>
          {addonBefore && <span className={styles.inputAddon}>{addonBefore}</span>}
          {inputElement}
          {addonAfter && <span className={styles.inputAddon}>{addonAfter}</span>}
        </div>
      ) : (
        inputElement
      )}

      {/* 错误提示 */}
      {hasError && errorMessage && (
        <p id={errorId} className={styles.inputError} role="alert">
          {errorMessage}
        </p>
      )}

      {/* 辅助说明 */}
      {helperText && !hasError && (
        <p id={helperId} className={styles.inputHelper}>
          {helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'ZenInput';

export default Input;
