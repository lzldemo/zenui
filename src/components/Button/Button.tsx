// src/components/Button/Button.tsx
import React, { forwardRef, useMemo } from 'react';
import styles from './Button.module.css';
import { ZenUIBaseProps, ComponentSize } from '../../types';
import { useLocale } from '../../LocaleProvider';

/**
 * Button 组件的视觉变体
 * - primary: 主要操作，使用主色填充
 * - secondary: 次要操作，使用次级背景色
 * - outline: 描边样式，常用于表单的“取消”
 * - ghost: 幽灵按钮，适用于有色背景上
 * - danger: 危险操作警告
 */
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

/**
 * Button 组件 Props 定义
 * 继承原生 button 属性，确保完全的 HTML 兼容性
 */
export interface ButtonProps
  extends ZenUIBaseProps, Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** 按钮变体 */
  variant?: ButtonVariant;
  /** 按钮尺寸 */
  size?: ComponentSize;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否处于加载状态。为 true 时会禁用按钮并显示加载动画 */
  loading?: boolean;
  /** 前置图标 */
  icon?: React.ReactNode;
  /** 原生 button 的 type 属性，默认 'button' 以避免表单中意外提交 */
  type?: 'button' | 'submit' | 'reset';
  /**
   * 无障碍标签。当按钮内容为空或只有图标时，此属性是必需的。
   * 这是无障碍的硬性要求：图标按钮必须有可访问的名称。
   */
  'aria-label'?: string;
  children?: React.ReactNode;
}

/**
 * ZenUI 的 Button 组件。
 *
 * 设计决策：
 * - 使用 forwardRef 以支持 ref 传递，这是组件库的行业标准做法。
 * - 样式通过 CSS Modules 实现隔离，使用 data-* 属性选择器来应用变体样式。
 * - 加载和禁用状态在逻辑上统一处理，均阻止点击事件。
 * - 图标按钮若未提供 aria-label，会在控制台发出警告。
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const { locale } = useLocale();

  const {
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    icon,
    type = 'button',
    className,
    style,
    children,
    'aria-label': ariaLabel,
    ...rest
  } = props;

  // 逻辑状态计算
  const isDisabled = disabled || loading;

  // 组装样式类名
  const classNames = useMemo(() => {
    const classes = [
      styles.zenButton,
      styles[`zenButton--${variant}`],
      styles[`zenButton--${size}`],
      isDisabled ? styles['zenButton--disabled'] : '',
      !children && icon ? styles['zenButton--iconOnly'] : '',
      className || '',
    ];
    return classes.filter(Boolean).join(' ');
  }, [variant, size, isDisabled, children, icon, className]);

  // 处理点击事件，当处于禁用或加载状态时阻止
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    props.onClick?.(e);
  };

  // 无障碍检查：图标按钮没有 aria-label 时发出警告
  if (!children && icon && !ariaLabel) {
    console.warn('[ZenUI] Button with only an icon must have an `aria-label` for accessibility.');
  }

  return (
    <button
      ref={ref}
      type={type}
      className={classNames}
      style={style}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
      aria-label={ariaLabel}
      onClick={handleClick}
      {...rest}
    >
      {loading && (
        <span className={styles.zenButton__loadingIcon} aria-hidden="true">
          {/* 内联一个简单的 loading spinner SVG，避免立即依赖 Icon 组件 */}
          <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">
            <path d="M12 2a10 10 0 1 0 10 10h-2a8 8 0 1 1-8-8V2z" />
          </svg>
        </span>
      )}
      {loading && <span className="visually-hidden">{locale.Button.loadingText}</span>}
      {icon && !loading && (
        <span className={styles.zenButton__icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children && <span className={styles.zenButton__content}>{children}</span>}
    </button>
  );
});

Button.displayName = 'ZenButton';

export default Button;
