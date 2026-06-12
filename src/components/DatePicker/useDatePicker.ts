// src/components/DatePicker/useDatePicker.ts
import { useState, useCallback, useMemo } from 'react';
import { getDaysInMonth, getFirstDayOfMonth, formatDate, parseDate, isSameDay } from './dateUtils';
import { ZenUILocale } from '../../locales/types';

export interface UseDatePickerOptions {
  value?: string;
  defaultValue?: string;
  onChange?: (dateStr: string) => void;
  disabledDate?: (date: Date) => boolean;
  locale?: ZenUILocale;
}

export interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  isDisabled: boolean;
}

export function useDatePicker(options: UseDatePickerOptions = {}) {
  const { value, defaultValue, onChange, disabledDate, locale } = options;

  const [selectedDate, setSelectedDate] = useState<Date | null>(() => {
    const initial = value || defaultValue;
    return initial ? parseDate(initial) : null;
  });

  const [panelMonth, setPanelMonth] = useState(() => {
    return selectedDate || new Date();
  });

  const currentValue = value !== undefined ? parseDate(value) : selectedDate;

  const calendarDays = useMemo((): CalendarDay[] => {
    const year = panelMonth.getFullYear();
    const month = panelMonth.getMonth();
    const today = new Date();

    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const daysInPrevMonth = getDaysInMonth(year, month - 1);

    const days: CalendarDay[] = [];

    for (let i = firstDay - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, daysInPrevMonth - i);
      days.push({
        date,
        day: daysInPrevMonth - i,
        isCurrentMonth: false,
        isToday: isSameDay(date, today),
        isSelected: currentValue ? isSameDay(date, currentValue) : false,
        isDisabled: disabledDate ? disabledDate(date) : false,
      });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push({
        date,
        day: i,
        isCurrentMonth: true,
        isToday: isSameDay(date, today),
        isSelected: currentValue ? isSameDay(date, currentValue) : false,
        isDisabled: disabledDate ? disabledDate(date) : false,
      });
    }

    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      const date = new Date(year, month + 1, i);
      days.push({
        date,
        day: i,
        isCurrentMonth: false,
        isToday: isSameDay(date, today),
        isSelected: currentValue ? isSameDay(date, currentValue) : false,
        isDisabled: disabledDate ? disabledDate(date) : false,
      });
    }

    return days;
  }, [panelMonth, currentValue, disabledDate]);

  const selectDate = useCallback(
    (date: Date) => {
      if (disabledDate?.(date)) return;

      const dateStr = formatDate(date);
      if (value === undefined) {
        setSelectedDate(date);
      }
      onChange?.(dateStr);
    },
    [value, onChange, disabledDate]
  );

  const goToPrevMonth = useCallback(() => {
    setPanelMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  }, []);

  const goToNextMonth = useCallback(() => {
    setPanelMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  }, []);

  // 使用 locale 的 formatDisplay 函数格式化日期显示
  const displayValue = useMemo(() => {
    if (!currentValue) return '';
    if (locale?.DatePicker?.formatDisplay) {
      return locale.DatePicker.formatDisplay(currentValue);
    }
    return formatDate(currentValue);
  }, [currentValue, locale]);

  return {
    calendarDays,
    panelMonth,
    currentValue,
    selectedDate,
    selectDate,
    goToPrevMonth,
    goToNextMonth,
    setPanelMonth,
    inputValue: currentValue ? formatDate(currentValue) : '',
    displayValue,
  };
}
