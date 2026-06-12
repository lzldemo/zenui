// src/components/DatePicker/DatePicker.tsx
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import styles from './DatePicker.module.css';
import { useDatePicker } from './useDatePicker';
import DatePickerPanel from './DatePickerPanel';
import { Input } from '../Input';
import { CalendarIcon, CloseIcon } from '../Icon';
import { ZenUIBaseProps } from '../../types';

export interface DatePickerProps extends ZenUIBaseProps {
  value?: string;
  defaultValue?: string;
  onChange?: (dateStr: string) => void;
  placeholder?: string;
  disabled?: boolean;
  allowClear?: boolean;
  disabledDate?: (date: Date) => boolean;
  zIndex?: number;
}

const DatePicker: React.FC<DatePickerProps> = ({
  value,
  defaultValue,
  onChange,
  placeholder = '请选择日期',
  disabled = false,
  allowClear = true,
  disabledDate,
  zIndex = 1000,
  className,
  style,
}) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const { calendarDays, panelTitle, selectDate, goToPrevMonth, goToNextMonth, inputValue } =
    useDatePicker({ value, defaultValue, onChange, disabledDate });

  const closePanel = useCallback(() => {
    setOpen(false);
  }, []);

  const handleSelect = useCallback(
    (date: Date) => {
      selectDate(date);
      closePanel();
    },
    [selectDate, closePanel]
  );

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) {
        return;
      }
      closePanel();
    };

    const timer = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 0);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open, closePanel]);

  const [panelPosition, setPanelPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPanelPosition({
        top: rect.bottom + 4 + window.scrollY,
        left: rect.left + window.scrollX,
      });
    }
  }, [open]);

  const handleClear = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange?.('');
    },
    [onChange]
  );

  return (
    <div ref={triggerRef} className={`${styles.datePicker} ${className || ''}`} style={style}>
      <Input
        value={inputValue}
        placeholder={placeholder}
        readOnly
        disabled={disabled}
        onClick={() => !disabled && setOpen(true)}
        suffix={
          <span className={styles.suffixContainer}>
            {allowClear && inputValue && !disabled && (
              <span
                role="button"
                aria-label="清空日期"
                className={styles.clearIcon}
                onClick={handleClear}
              >
                <CloseIcon size={14} />
              </span>
            )}
            <span
              role="button"
              aria-label="打开日历"
              className={styles.calendarIcon}
              onClick={() => !disabled && setOpen(!open)}
            >
              <CalendarIcon size={16} aria-hidden="true" />
            </span>
          </span>
        }
      />

      {open &&
        createPortal(
          <div
            ref={panelRef}
            className={styles.popupContainer}
            style={{
              position: 'absolute',
              top: panelPosition.top,
              left: panelPosition.left,
              zIndex,
            }}
          >
            <DatePickerPanel
              days={calendarDays}
              title={panelTitle}
              onPrevMonth={goToPrevMonth}
              onNextMonth={goToNextMonth}
              onSelect={handleSelect}
              onClose={closePanel}
            />
          </div>,
          document.body
        )}
    </div>
  );
};

DatePicker.displayName = 'ZenDatePicker';

export default DatePicker;
