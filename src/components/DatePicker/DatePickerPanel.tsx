// src/components/DatePicker/DatePickerPanel.tsx
import React, { useEffect, useRef } from 'react';
import styles from './DatePicker.module.css';
import { CalendarDay } from './dateUtils';
import { ArrowDownIcon } from '../Icon';
import { useLocale } from '../../LocaleProvider';

export interface DatePickerPanelProps {
  days: CalendarDay[];
  panelMonth: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelect: (date: Date) => void;
  onClose: () => void;
}

const DatePickerPanel: React.FC<DatePickerPanelProps> = ({
  days,
  panelMonth,
  onPrevMonth,
  onNextMonth,
  onSelect,
  onClose,
}) => {
  const { locale } = useLocale();
  const weekDayNames: string[] = locale.DatePicker.weekDayNamesShort;
  const panelRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLButtonElement>(null);

  const panelTitle =
    locale.code === 'zh-CN'
      ? `${panelMonth.getFullYear()}年 ${locale.DatePicker.monthNames[panelMonth.getMonth()]}`
      : `${locale.DatePicker.monthNames[panelMonth.getMonth()]} ${panelMonth.getFullYear()}`;

  useEffect(() => {
    const timer = setTimeout(() => {
      todayRef.current?.focus();
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const currentIndex = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>('[data-day-index]') || []
    ).indexOf(e.target as HTMLElement);

    if (e.key === 'Escape') {
      onClose();
      return;
    }

    const buttons = panelRef.current?.querySelectorAll<HTMLElement>('[data-day-index]') || [];
    let nextIndex = currentIndex;

    switch (e.key) {
      case 'ArrowLeft':
        nextIndex = Math.max(0, currentIndex - 1);
        break;
      case 'ArrowRight':
        nextIndex = Math.min(buttons.length - 1, currentIndex + 1);
        break;
      case 'ArrowUp':
        nextIndex = Math.max(0, currentIndex - 7);
        break;
      case 'ArrowDown':
        nextIndex = Math.min(buttons.length - 1, currentIndex + 7);
        break;
      default:
        return;
    }

    e.preventDefault();
    buttons[nextIndex]?.focus();
  };

  return (
    <div
      ref={panelRef}
      className={styles.datePickerPanel}
      role="grid"
      aria-label={locale.code === 'zh-CN' ? '日期选择面板' : 'Date selection panel'}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.panelHeader}>
        <button
          type="button"
          className={styles.monthBtn}
          onClick={onPrevMonth}
          aria-label={locale.code === 'zh-CN' ? '上个月' : 'Previous month'}
        >
          <ArrowDownIcon size={16} aria-hidden="true" style={{ transform: 'rotate(90deg)' }} />
        </button>
        <span className={styles.panelTitle}>{panelTitle}</span>
        <button
          type="button"
          className={styles.monthBtn}
          onClick={onNextMonth}
          aria-label={locale.code === 'zh-CN' ? '下个月' : 'Next month'}
        >
          <ArrowDownIcon size={16} aria-hidden="true" style={{ transform: 'rotate(-90deg)' }} />
        </button>
      </div>

      <div className={styles.weekHeader}>
        {weekDayNames.map((day) => (
          <div key={day} className={styles.weekDay} aria-hidden="true">
            {day}
          </div>
        ))}
      </div>

      <div className={styles.dayGrid}>
        {days.map((day, index) => {
          const year = day.date.getFullYear();
          const month = day.date.getMonth();
          const dateNum = day.day;
          const monthName = locale.DatePicker.monthNames[month];
          const todaySuffix = day.isToday ? (locale.code === 'zh-CN' ? '，今天' : ', today') : '';
          const selectedSuffix = day.isSelected ? (locale.code === 'zh-CN' ? '，已选中' : ', selected') : '';
          const ariaLabel =
            locale.code === 'zh-CN'
              ? `${year}年${month + 1}月${dateNum}日${todaySuffix}${selectedSuffix}`
              : `${monthName} ${dateNum}, ${year}${todaySuffix}${selectedSuffix}`;

          return (
            <button
              key={`${day.date.toISOString()}-${index}`}
              type="button"
              className={`
                ${styles.dayCell}
                ${day.isCurrentMonth ? styles['dayCell--currentMonth'] : styles['dayCell--otherMonth']}
                ${day.isToday ? styles['dayCell--today'] : ''}
                ${day.isSelected ? styles['dayCell--selected'] : ''}
                ${day.isDisabled ? styles['dayCell--disabled'] : ''}
              `
                .trim()
                .replace(/\s+/g, ' ')}
              data-day-index={index}
              ref={day.isToday ? todayRef : undefined}
              onClick={() => !day.isDisabled && onSelect(day.date)}
              disabled={day.isDisabled}
              aria-label={ariaLabel}
              aria-selected={day.isSelected}
              tabIndex={day.isToday ? 0 : -1}
            >
              <span className={styles.dayNumber}>{day.day}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

DatePickerPanel.displayName = 'ZenDatePickerPanel';

export default DatePickerPanel;
