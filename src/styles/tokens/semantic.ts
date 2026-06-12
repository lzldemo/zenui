// src/styles/tokens/semantic.ts
// 语义令牌：为原始令牌赋予设计含义。组件只能引用这一层的定义。
import {
  palette,
  spacing,
  fontSize,
  fontWeight,
  lineHeight,
  borderRadius,
  shadow,
} from './primitives';

export const semanticTokens = {
  colors: {
    // 主色系
    primary: palette.blue[500],
    primaryHover: palette.blue[600],
    primaryActive: palette.blue[700],
    primaryLight: palette.blue[50],

    // 中性色系（用于文字、边框、背景）
    text: palette.neutral[900],
    textSecondary: palette.neutral[500],
    textDisabled: palette.neutral[300],
    border: palette.neutral[200],
    borderHover: palette.neutral[400],
    background: palette.neutral[0],
    backgroundSecondary: palette.neutral[50],
    backgroundDisabled: palette.neutral[100],

    // 语义色系
    danger: palette.red[500],
    dangerHover: palette.red[600],
    success: palette.green[500],
    warning: palette.yellow[500],
  },
  // 将其他原子令牌直接透传为语义令牌
  spacing,
  fontSize,
  fontWeight,
  lineHeight,
  borderRadius,
  shadow,
} as const;

// 这是可供消费者自定义的主题契约类型
export type SemanticTokens = typeof semanticTokens;
