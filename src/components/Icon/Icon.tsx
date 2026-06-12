// src/components/Icon/Icon.tsx
import React, { forwardRef } from 'react';
import { IconProps } from './types';

/**
 * Icon 组件的标准容器。
 * 所有具体的图标组件（如 Search, Close, ArrowDown）都是此组件的特殊实例。
 *
 * 设计决策：
 * - 使用 forwardRef 以支持 SVG 元素的 ref。
 * - 默认使用 currentColor 实现颜色继承。
 * - 提供语义化的 role="img"，并强制要求 aria-label 以保证无障碍访问。
 */
interface IconBaseProps extends IconProps {
  /** SVG 的 viewBox */
  viewBox?: string;
  /** 图标的具体路径/形状 */
  children: React.ReactNode;
}

const IconBase = forwardRef<SVGSVGElement, IconBaseProps>((props, ref) => {
  const {
    size = '1em',
    color = 'currentColor',
    viewBox = '0 0 24 24',
    className,
    style,
    'aria-label': ariaLabel,
    children,
    ...rest
  } = props;

  // 如果未提供 aria-label，在开发环境抛出警告
  if (!ariaLabel) {
    console.warn('[ZenUI] Icon components should have an `aria-label` for screen reader support.');
  }

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      width={size}
      height={size}
      fill={color}
      className={className}
      style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}
      role="img"
      aria-label={ariaLabel}
      focusable="false"
      aria-hidden={ariaLabel ? undefined : true}
      {...rest}
    >
      {children}
    </svg>
  );
});

IconBase.displayName = 'ZenIconBase';

export default IconBase;
