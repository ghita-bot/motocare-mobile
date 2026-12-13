import { addDays, toISODate } from '@/utils/format';

/** YYYY-MM-DD relatif terhadap hari ini */
export const isoDay = (offset: number) => toISODate(addDays(offset));

/** ISO datetime relatif terhadap hari ini */
export const isoAt = (offsetDays: number, hh = 9, mm = 0) => {
  const d = addDays(offsetDays);
  d.setHours(hh, mm, 0, 0);
  return d.toISOString();
};
