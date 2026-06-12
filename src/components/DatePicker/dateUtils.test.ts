import {
  getDaysInMonth,
  getFirstDayOfMonth,
  formatDate,
  parseDate,
  isSameDay,
  isDateInRange,
} from './dateUtils';

describe('dateUtils', () => {
  describe('getDaysInMonth', () => {
    it('应该返回正确的月份天数', () => {
      expect(getDaysInMonth(2025, 0)).toBe(31);
      expect(getDaysInMonth(2025, 1)).toBe(28);
      expect(getDaysInMonth(2024, 1)).toBe(29);
      expect(getDaysInMonth(2025, 3)).toBe(30);
    });
  });

  describe('getFirstDayOfMonth', () => {
    it('应该返回当月第一天是周几（0=周日）', () => {
      expect(getFirstDayOfMonth(2025, 5)).toBe(0);
      expect(getFirstDayOfMonth(2025, 0)).toBe(3);
    });
  });

  describe('formatDate', () => {
    it('应该将 Date 格式化为 yyyy-MM-dd', () => {
      expect(formatDate(new Date(2025, 5, 15))).toBe('2025-06-15');
      expect(formatDate(new Date(2025, 0, 1))).toBe('2025-01-01');
    });

    it('应该正确处理个位数的月和日（补零）', () => {
      expect(formatDate(new Date(2025, 2, 5))).toBe('2025-03-05');
    });
  });

  describe('parseDate', () => {
    it('应该正确解析 yyyy-MM-dd 格式', () => {
      const result = parseDate('2025-06-15');
      expect(result).toBeInstanceOf(Date);
      expect(result?.getFullYear()).toBe(2025);
      expect(result?.getMonth()).toBe(5);
      expect(result?.getDate()).toBe(15);
    });

    it('应该对无效字符串返回 null', () => {
      expect(parseDate('')).toBeNull();
      expect(parseDate('invalid')).toBeNull();
      expect(parseDate('2025-13-01')).toBeNull();
    });
  });

  describe('isSameDay', () => {
    it('应该正确判断同一天', () => {
      expect(isSameDay(new Date(2025, 5, 15), new Date(2025, 5, 15))).toBe(true);
    });

    it('应该正确判断不同天', () => {
      expect(isSameDay(new Date(2025, 5, 15), new Date(2025, 5, 16))).toBe(false);
      expect(isSameDay(new Date(2025, 5, 15), new Date(2025, 6, 15))).toBe(false);
    });
  });

  describe('isDateInRange', () => {
    it('应该正确判断日期在范围内', () => {
      const start = new Date(2025, 0, 1);
      const end = new Date(2025, 11, 31);
      expect(isDateInRange(new Date(2025, 5, 15), start, end)).toBe(true);
    });

    it('应该正确判断日期在范围外', () => {
      const start = new Date(2025, 0, 1);
      const end = new Date(2025, 11, 31);
      expect(isDateInRange(new Date(2024, 5, 15), start, end)).toBe(false);
      expect(isDateInRange(new Date(2026, 5, 15), start, end)).toBe(false);
    });

    it('应该在没有范围限制时返回 true', () => {
      expect(isDateInRange(new Date(2025, 5, 15))).toBe(true);
    });
  });
});
