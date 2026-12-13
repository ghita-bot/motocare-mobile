import { demoUser } from './users';
import { vehicles } from './vehicles';
import { services } from './services';
import { branches } from './branches';
import { bookings, invoices, payments, serviceRecords, notifications, reminders, mechanics } from './bookings';

/** In-memory "database" untuk mode mock. Hilang saat app di-reload. */
export const db = {
  user: { ...demoUser },
  vehicles: [...vehicles],
  services,
  branches,
  bookings: [...bookings],
  invoices: [...invoices],
  payments: [...payments],
  serviceRecords: [...serviceRecords],
  notifications: [...notifications],
  reminders: [...reminders],
  mechanics,
};
