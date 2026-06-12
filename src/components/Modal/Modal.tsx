// src/components/Modal/Modal.tsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import styles from './Modal.module.css';
import { ZenUIBaseProps } from '../../types';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockScroll } from '../../hooks/useLockScroll';
import { CloseIcon } from '../Icon';
import { useLocale } from '../../LocaleProvider';

export interface ModalProps extends ZenUIBaseProps {
  /** 是否显示模态框 */
  open: boolean;
  /** 关闭回调 */
  onClose: () => void;
  /** 标题 */
  title?: React.ReactNode;
  /** 底部内容，通常放按钮。如果不传则不显示底部区域 */
  footer?: React.ReactNode;
  /** 点击遮罩层是否关闭，默认 true */
  maskClosable?: boolean;
  /** 按下 Esc 是否关闭，默认 true */
  keyboard?: boolean;
  /** 宽度 */
  width?: number | string;
  /** 关闭后是否销毁 DOM */
  destroyOnClose?: boolean;
  /** z-index 层级 */
  zIndex?: number;
  children?: React.ReactNode;
}

/**
 * ZenUI 的 Modal 组件。
 *
 * 设计决策（这是本项目架构最复杂的组件，体现了多项企业级能力）：
 *
 * 1. Portal 渲染：通过 createPortal 将模态框渲染到 body 下，避免父元素的 CSS 上下文干扰。
 * 2. 焦点陷阱：通过 useFocusTrap Hook 实现 Tab 键在模态框内循环，符合 WAI-ARIA 对话框模式。
 * 3. 滚动锁定：通过 useLockScroll Hook 阻止背景页面滚动。
 * 4. 动画方案：使用 CSS transition + 状态机（enter/entered/exit），零依赖。
 * 5. 键盘交互：Escape 关闭，点击遮罩关闭。
 * 6. 无障碍：role="dialog", aria-modal="true", aria-labelledby 等属性。
 */
const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  footer,
  maskClosable = true,
  keyboard = true,
  width = 520,
  destroyOnClose = false,
  zIndex = 1000,
  className,
  style,
  children,
}) => {
  const { locale } = useLocale();
  // 动画状态机：'enter' | 'entered' | 'exit'
  const [animationState, setAnimationState] = useState<'enter' | 'entered' | 'exit'>('enter');
  const [shouldRender, setShouldRender] = useState(open);
  const titleId = useRef(`zen-modal-title-${Math.random().toString(36).slice(2)}`);

  // 焦点陷阱（只在 open 且已进入时激活）
  const focusTrapRef = useFocusTrap(open && animationState === 'entered');

  // 滚动锁定（只在 open 时激活）
  useLockScroll(open);

  // 处理打开/关闭的动画状态转换
  useEffect(() => {
    if (open) {
      setShouldRender(true);
      setAnimationState('enter');
      // 下一帧切换到 entered，触发 CSS transition
      const timer = requestAnimationFrame(() => {
        setAnimationState('entered');
      });
      return () => cancelAnimationFrame(timer);
    } else {
      setAnimationState('exit');
      // 等动画结束后卸载 DOM
      const timer = setTimeout(() => {
        if (destroyOnClose) {
          setShouldRender(false);
        }
      }, 200); // 与 CSS transition 时长一致
      return () => clearTimeout(timer);
    }
  }, [open, destroyOnClose]);

  // 键盘事件：Escape 关闭
  useEffect(() => {
    if (!open || !keyboard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, keyboard, onClose]);

  // 点击遮罩关闭
  const handleMaskClick = useCallback(
    (e: React.MouseEvent) => {
      if (maskClosable && e.target === e.currentTarget) {
        onClose();
      }
    },
    [maskClosable, onClose]
  );

  // 动画类名映射
  const animationClassName =
    {
      enter: styles['modalRoot--enter'],
      entered: styles['modalRoot--entered'],
      exit: styles['modalRoot--exit'],
    }[animationState] || '';

  if (!shouldRender && destroyOnClose) {
    return null;
  }

  if (!shouldRender && !open) {
    return null;
  }

  // 使用 Portal 渲染到 body
  return createPortal(
    <div
      className={`${styles.modalRoot} ${animationClassName} ${className || ''}`}
      style={{ zIndex, ...style }}
    >
      {/* 遮罩层 */}
      <div className={styles.modalMask} onClick={handleMaskClick} aria-hidden="true" />

      {/* 对话框容器 */}
      <div
        ref={focusTrapRef}
        className={styles.modalDialog}
        style={{ width: typeof width === 'number' ? `${width}px` : width }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId.current}
      >
        {/* 头部 */}
        {title && (
          <div className={styles.modalHeader}>
            <h2 id={titleId.current} className={styles.modalTitle}>
              {title}
            </h2>
            <button
              className={styles.modalCloseBtn}
              onClick={onClose}
              aria-label={locale.Modal.closeButtonAriaLabel}
              type="button"
            >
              <CloseIcon aria-hidden="true" size={20} />
            </button>
          </div>
        )}

        {/* 内容 */}
        <div className={styles.modalBody}>{children}</div>

        {/* 底部 */}
        {footer !== undefined && <div className={styles.modalFooter}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
};

Modal.displayName = 'ZenModal';

export default Modal;
