import type { Branch, Service, TimeSlot } from '@/types';
import { USE_MOCK } from './config';
import { db } from '@/data/db';
import { http, mock, ApiError } from './http';

const TIMES = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

export const slotsFor = (branchId: string, date: string): TimeSlot[] =>
  TIMES.map((time) => {
    const booked = hash(branchId + date + time) % 4; // 0..3
    const taken = db.bookings.filter(
      (b) => b.branchId === branchId && b.bookingDate === date && b.bookingTime === time && b.status !== 'CANCELLED',
    ).length;
    const total = Math.min(3, booked + taken);
    return { time, capacity: 3, booked: total, available: total < 3 };
  });

export const branchService = {
  /** GET /branches?search= */
  list: (search?: string): Promise<Branch[]> =>
    USE_MOCK
      ? mock(() => {
          const q = (search ?? '').toLowerCase();
          return db.branches.filter((b) => b.status === 'ACTIVE' && (b.name + b.city + b.address).toLowerCase().includes(q));
        })
      : http('/branches', { query: { search } }),

  /** GET /branches/:id */
  get: (id: string): Promise<Branch> =>
    USE_MOCK
      ? mock(() => {
          const b = db.branches.find((x) => x.id === id);
          if (!b) throw new ApiError('Cabang tidak ditemukan', 404);
          return b;
        })
      : http(`/branches/${id}`),

  /** GET /branches/:id/services */
  services: (id: string): Promise<Service[]> =>
    USE_MOCK
      ? mock(() => {
          const b = db.branches.find((x) => x.id === id);
          return db.services.filter((s) => b?.serviceIds.includes(s.id));
        })
      : http(`/branches/${id}/services`),

  /** GET /branches/:id/availability?date=YYYY-MM-DD */
  availability: (id: string, date: string): Promise<TimeSlot[]> =>
    USE_MOCK ? mock(() => slotsFor(id, date), 400) : http(`/branches/${id}/availability`, { query: { date } }),
};
