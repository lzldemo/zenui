// src/hooks/useFocusTrap.ts
import { useEffect, useRef } from 'react';

/**
 * 焦点陷阱 Hook
 *
 * 设计决策：
 * 将焦点陷阱抽象为独立的 Hook，体现了"关注点分离"的原则。
 * 这个 Hook 可被 Modal、Drawer、Dropdown Menu 等所有需要焦点管理的组件复用。
 *
 * 实现原理：
 * 监听 keydown 事件，当 Tab 键试图离开容器时，手动将焦点移回第一个/最后一个可聚焦元素。
 * 这是 WAI-ARIA 对话框模式的标准实现。
 */

// 可聚焦元素的选择器（行业通用方案）
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function useFocusTrap(active: boolean) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;

    // 记录打开模态框前的焦点元素，以便关闭时恢复
    previousActiveElement.current = document.activeElement as HTMLElement;

    // 延迟聚焦，确保 DOM 已渲染
    const timer = setTimeout(() => {
      const container = containerRef.current;
      if (!container) return;

      const focusableElements = container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      const firstFocusable = focusableElements[0];

      // 优先聚焦到标记了 autoFocus 的元素，否则聚焦第一个可聚焦元素
      const autoFocusElement = container.querySelector<HTMLElement>('[data-autofocus]');
      (autoFocusElement || firstFocusable)?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const container = containerRef.current;
      if (!container) return;

      const focusableElements = container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusableElements.length === 0) return;

      const firstFocusable = focusableElements[0];
      const lastFocusable = focusableElements[focusableElements.length - 1];

      if (e.shiftKey) {
        // Shift + Tab：如果焦点在第一个元素，则跳到最后一个
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        // Tab：如果焦点在最后一个元素，则跳到第一个
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);

      // 关闭后恢复焦点
      previousActiveElement.current?.focus();
    };
  }, [active]);

  return containerRef;
}
