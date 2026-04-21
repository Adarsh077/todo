import { PRIORITY_COLOR } from '../constants';

export const mkId = () => Math.random().toString(36).slice(2, 8);

export function isToday(dueDateStr) {
  if (!dueDateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDateStr + ' 2026');
  due.setHours(0, 0, 0, 0);
  return due.getTime() === today.getTime();
}

export function getCardLeftColor(task) {
  if (task.priority === 'high') return PRIORITY_COLOR.high;
  if (isToday(task.due)) return PRIORITY_COLOR.med;
  return 'var(--border)';
}
