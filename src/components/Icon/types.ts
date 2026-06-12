// src/components/Icon/types.ts
import { ZenUIBaseProps } from '../../types';

/**
 * Icon 组件的 Props 定义
 * 设计决策：使用 currentColor 方案，让图标颜色自动继承父元素的 color 属性。
 * 这是行业通用做法，避免了为每个颜色变体传递繁琐的 props。
 */
export interface IconProps extends ZenUIBaseProps {
  /** 图标尺寸。可以是预定义尺寸或自定义CSS值 */
  size?: number | string;
  /** 图标颜色。默认 'currentColor' 以继承父级颜色 */
  color?: string;
  /** 无障碍标签。说明这个图标的语义，对屏幕阅读器至关重要 */
  'aria-label'?: string;
}
