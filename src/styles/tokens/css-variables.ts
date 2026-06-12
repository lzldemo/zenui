// src/styles/tokens/css-variables.ts
// 工具：将 JS 语义令牌对象转换为 CSS Variables 字符串。

/**
 * 将嵌套的令牌对象扁平化为 CSS 变量声明。
 * 例如 { colors: { primary: 'blue' } } -> `--colors-primary: blue;`
 */
export function tokensToCssVariables(tokens: Record<string, unknown>, prefix = 'zen'): string {
  let cssVars = '';

  function walk(obj: Record<string, unknown>, currentKey: string): void {
    Object.entries(obj).forEach(([key, value]) => {
      const newKey = currentKey ? `${currentKey}-${key}` : key;
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        walk(value as Record<string, unknown>, newKey);
      } else {
        cssVars += `--${prefix}-${newKey}: ${value};\n`;
      }
    });
  }

  walk(tokens, '');
  return cssVars;
}
