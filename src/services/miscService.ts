import type { AppNotification, MaintenanceReminder, ReviewPayload } from '@/types';
import { http, list } from './http';
import { mapNotification, mapReminder, type Row } from './adapters';
export const notificationService = {
  list: async (): Promise<AppNotification[]> => (await list<Row>('/notifications')).map(mapNotification),
  markAllRead: async (): Promise<void> => { await http('/notifications/read-all', { method: 'POST' }); },
};
export const reminderService = { list: async (): Promise<MaintenanceReminder[]> => (await http<Row[]>('/maintenance-reminders')).filter(r => r.next_service_date || r.next_odometer).map(mapReminder) };
export const reviewService = { create: async ({ bookingId, ...body }: ReviewPayload): Promise<void> => { await http(`/bookings/${bookingId}/review`, { method: 'POST', body }); } };
