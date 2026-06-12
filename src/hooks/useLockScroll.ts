// src/hooks/useLockScroll.ts
import { useEffect } from 'react';

/**
 * 滚动锁定 Hook
 *
 * 当 Modal、Drawer 等覆盖层打开时，阻止背后页面的滚动。
 * 通过设置 body 的 overflow 属性实现，同时记录原始值以便恢复。
 */
export function useLockScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // 计算滚动条宽度，避免页面抖动（常见细节处理）
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [locked]);
}
