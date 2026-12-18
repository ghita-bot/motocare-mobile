import type { Booking, CreateBookingPayload, StatusHistory } from '@/types';
import { http, list, ApiError } from './http';
import { mapBooking, mapHistory, type Row } from './adapters';
import { branchService } from './branchService';
export const bookingTotal = (b: Pick<Booking, 'services'>) => b.services.reduce((sum, s) => sum + s.price * s.quantity, 0);
export const bookingService = {
  list: async (): Promise<Booking[]> => (await list<Row>('/bookings')).map(mapBooking),
  get: async (id: string): Promise<Booking> => mapBooking(await http<Row>(`/bookings/${id}`)),
  create: async (p: CreateBookingPayload): Promise<Booking> => {
    const slots = await branchService.availability(p.branchId, p.bookingDate);
    const slot = slots.find(s => s.time === p.bookingTime && s.available);
    if (!slot?.id) throw new ApiError('Slot sudah tidak tersedia. Pilih jadwal lain.', 409);
    const r = await http<Row>('/bookings', { method: 'POST', body: { vehicle_id: p.vehicleId, branch_id: p.branchId, booking_slot_id: slot.id, services: p.serviceIds.map(service_id => ({ service_id, qty: 1 })), notes: p.notes } });
    return bookingService.get(String(r.id));
  },
  cancel: async (id: string): Promise<Booking> => { await http(`/bookings/${id}/cancel`, { method: 'POST' }); return bookingService.get(id); },
  statusHistory: async (id: string): Promise<StatusHistory[]> => (await http<Row[]>(`/bookings/${id}/status-history`)).map(mapHistory),
};
