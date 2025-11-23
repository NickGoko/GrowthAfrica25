// Date utility functions

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};

export const getMonthName = (month: number): string => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[month];
};

export const getShortMonthName = (month: number): string => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[month];
};

export const getDayName = (dayOfWeek: number): string => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[dayOfWeek];
};

export const getWeekNumber = (date: Date): number => {
  const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  const dayOfMonth = date.getDate();
  const dayOffset = startOfMonth.getDay();
  return Math.ceil((dayOfMonth + dayOffset) / 7);
};

export const isWeekend = (date: Date): boolean => {
  const day = date.getDay();
  return day === 0 || day === 6;
};

export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const parseMonth = (monthStr: string): { year: number; month: number } => {
  const [year, month] = monthStr.split('-').map(Number);
  return { year, month: month - 1 };
};

export const formatMonth = (year: number, month: number): string => {
  return `${year}-${String(month + 1).padStart(2, '0')}`;
};

export const getCurrentMonth = (): string => {
  const now = new Date();
  return formatMonth(now.getFullYear(), now.getMonth());
};

export const getWeeksInMonth = (year: number, month: number): { start: number; end: number }[] => {
  const weeks: { start: number; end: number }[] = [];
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = new Date(year, month, 1);
  const firstDayOfWeek = firstDay.getDay();

  let weekStart = 1;

  // First week
  if (firstDayOfWeek !== 0) {
    const daysLeftInFirstWeek = 7 - firstDayOfWeek;
    weeks.push({ start: 1, end: Math.min(daysLeftInFirstWeek, daysInMonth) });
    weekStart = daysLeftInFirstWeek + 1;
  }

  // Remaining weeks
  while (weekStart <= daysInMonth) {
    const weekEnd = Math.min(weekStart + 6, daysInMonth);
    weeks.push({ start: weekStart, end: weekEnd });
    weekStart = weekEnd + 1;
  }

  return weeks;
};

export const getDayDetails = (year: number, month: number): {
  date: Date;
  day: number;
  dayName: string;
  isWeekend: boolean;
  weekNumber: number;
}[] => {
  const days: { date: Date; day: number; dayName: string; isWeekend: boolean; weekNumber: number; }[] = [];
  const daysInMonth = getDaysInMonth(year, month);

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    days.push({
      date,
      day,
      dayName: getDayName(date.getDay()),
      isWeekend: isWeekend(date),
      weekNumber: getWeekNumber(date),
    });
  }

  return days;
};
