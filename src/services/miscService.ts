import type { AppNotification, MaintenanceReminder, ReviewPayload } from '@/types';
import { USE_MOCK } from './config';
import { db } from '@/data/db';
import { http, mock } from './http';

export const notificationService = {
  /** GET /notifications */
  list: (): Promise<AppNotification[]> =>
    USE_MOCK ? mock(() => [...db.notifications].sort((a, b) => b.createdAt.localeCompare(a.createdAt)), 350) : http('/notifications'),

  /** POST /notifications/read-all */
  markAllRead: (): Promise<void> =>
    USE_MOCK
      ? mock(() => {
          db.notifications = db.notifications.map((n) => ({ ...n, read: true }));
        }, 200)
      : http('/notifications/read-all', { method: 'POST' }),
};

export const reminderService = {
  /** GET /maintenance-reminders */
  list: (): Promise<MaintenanceReminder[]> =>
    USE_MOCK ? mock(() => [...db.reminders], 350) : http('/maintenance-reminders'),
};

export const reviewService = {
  /** POST /reviews */
  create: (p: ReviewPayload): Promise<void> =>
    USE_MOCK
      ? mock(() => {
          const b = db.bookings.find((x) => x.id === p.bookingId);
          if (b) b.reviewed = true;
        }, 700)
      : http('/reviews', { method: 'POST', body: p }),
};
