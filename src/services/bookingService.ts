import type { Booking, CreateBookingPayload, StatusHistory } from '@/types';
import type { RawBooking } from '@/data/bookings';
import { USE_MOCK } from './config';
import { db } from '@/data/db';
import { http, mock, ApiError } from './http';
import { slotsFor } from './branchService';

const hydrate = (b: RawBooking): Booking => ({
  ...b,
  vehicle: db.vehicles.find((v) => v.id === b.vehicleId) ?? db.vehicles[0],
  branch: db.branches.find((x) => x.id === b.branchId)!,
});

export const bookingTotal = (b: Pick<Booking, 'services'>) =>
  b.services.reduce((a, s) => a + s.price * s.quantity, 0);

export const bookingService = {
  /** GET /bookings */
  list: (): Promise<Booking[]> =>
    USE_MOCK
      ? mock(() => db.bookings.map(hydrate).sort((a, b) => (b.bookingDate + b.bookingTime).localeCompare(a.bookingDate + a.bookingTime)))
      : http('/bookings'),

  /** GET /bookings/:id */
  get: (id: string): Promise<Booking> =>
    USE_MOCK
      ? mock(() => {
          const b = db.bookings.find((x) => x.id === id);
          if (!b) throw new ApiError('Booking tidak ditemukan', 404);
          return hydrate(b);
        })
      : http(`/bookings/${id}`),

  /** POST /bookings  (backend wajib transactional - BR-09 No Double Booking) */
  create: (p: CreateBookingPayload): Promise<Booking> =>
    USE_MOCK
      ? mock(() => {
          const slot = slotsFor(p.branchId, p.bookingDate).find((s) => s.time === p.bookingTime);
          if (!slot?.available) throw new ApiError('Slot yang dipilih sudah penuh, pilih jam lain.', 409);
          const now = new Date().toISOString();
          const raw: RawBooking = {
            id: 'bk-' + Date.now(),
            bookingCode: 'MC-' + p.branchId.slice(3, 6).toUpperCase() + '-' + String(Math.floor(Math.random() * 9000) + 1000),
            userId: db.user.id,
            vehicleId: p.vehicleId,
            branchId: p.branchId,
            bookingDate: p.bookingDate,
            bookingTime: p.bookingTime,
            status: 'PENDING',
            notes: p.notes,
            createdAt: now,
            services: p.serviceIds.map((id) => {
              const s = db.services.find((x) => x.id === id)!;
              return { serviceId: s.id, name: s.name, quantity: 1, price: s.price };
            }),
            statusHistory: [{ status: 'PENDING', at: now }],
          };
          db.bookings.unshift(raw);
          return hydrate(raw);
        }, 800)
      : http('/bookings', { method: 'POST', body: p }),

  /** POST /bookings/:id/cancel */
  cancel: (id: string): Promise<Booking> =>
    USE_MOCK
      ? mock(() => {
          const b = db.bookings.find((x) => x.id === id);
          if (!b) throw new ApiError('Booking tidak ditemukan', 404);
          if (!['PENDING', 'CONFIRMED'].includes(b.status)) throw new ApiError('Booking tidak dapat dibatalkan', 400);
          const h: StatusHistory = { status: 'CANCELLED', at: new Date().toISOString(), note: 'Dibatalkan oleh customer' };
          b.status = 'CANCELLED';
          b.statusHistory = [...b.statusHistory, h];
          return hydrate(b);
        })
      : http(`/bookings/${id}/cancel`, { method: 'POST' }),

  /** GET /bookings/:id/status-history */
  statusHistory: (id: string): Promise<StatusHistory[]> =>
    USE_MOCK ? mock(() => db.bookings.find((b) => b.id === id)?.statusHistory ?? []) : http(`/bookings/${id}/status-history`),
};
