import { Lunar } from 'lunar-typescript';
import { format, parseISO } from 'date-fns';
import { vi } from 'date-fns/locale';

/**
 * Utility to get Lunar date from Solar date string (YYYY-MM-DD)
 * Returns formatted string like "15/08" (Day/Month Lunar)
 */
export function getLunarDate(solarDateStr: string): string {
  try {
    const date = parseISO(solarDateStr);
    const lunar = Lunar.fromDate(date);
    return `${lunar.getDay()}/${lunar.getMonth()}`;
  } catch (error) {
    return "";
  }
}

/**
 * Utility to get full Lunar text for display
 */
export function getFullLunarDate(solarDate: Date): string {
  const lunar = Lunar.fromDate(solarDate);
  return `Ngày ${lunar.getDay()} tháng ${lunar.getMonth()} âm lịch`;
}
