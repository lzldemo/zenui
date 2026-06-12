// src/types/index.ts
import React from 'react';

/**
 * ZenUI 组件的通用尺寸类型
 * 这是行业通用方案：大多数组件库都有类似的尺寸枚举
 */
export type ComponentSize = 'sm' | 'md' | 'lg';

/**
 * 基础 Props，所有 ZenUI 组件都会继承
 */
export interface ZenUIBaseProps {
  /** 自定义类名 */
  className?: string;
  /** 自定义样式 */
  style?: React.CSSProperties;
  /** 数据测试标识，用于自动化测试 */
  'data-testid'?: string;
}
