'use strict';

const { toDateStr, addDays, dateRange } = require('../src/utils/dateUtils');

describe('dateUtils', () => {
  describe('toDateStr', () => {
    it('formats calendar dates in UTC, including dates near a timezone boundary', () => {
      expect(toDateStr(new Date('2024-01-01T00:30:00+02:00'))).toBe('2023-12-31');
    });
  });

  describe('addDays', () => {
    it('crosses leap days and year boundaries using calendar days', () => {
      expect(addDays('2024-02-28', 1)).toBe('2024-02-29');
      expect(addDays('2024-12-31', 1)).toBe('2025-01-01');
    });
  });

  describe('dateRange', () => {
    it('includes both endpoints and leap day in a calendar-date range', () => {
      expect(dateRange('2024-02-28', '2024-03-01')).toEqual([
        '2024-02-28',
        '2024-02-29',
        '2024-03-01',
      ]);
    });
  });
});
