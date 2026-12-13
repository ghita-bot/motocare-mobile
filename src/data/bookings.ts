import type { Booking, Invoice, Mechanic, ServiceRecord, Payment, AppNotification, MaintenanceReminder, BookingStatus, StatusHistory } from '@/types';
import { isoAt, isoDay } from './helpers';
import { services } from './services';

export type RawBooking = Omit<Booking, 'vehicle' | 'branch'>;

const mech = (id: string, name: string, specialty: string, rating: number): Mechanic => ({ id, name, specialty, rating });
export const mechanics = [
  mech('m-1', 'Budi Santoso', 'Mesin & CVT', 4.9),
  mech('m-2', 'Andi Saputra', 'Rem & Suspensi', 4.8),
  mech('m-3', 'Dedi Kurniawan', 'Kelistrikan', 4.7),
];

const svc = (id: string, qty = 1) => {
  const s = services.find((x) => x.id === id)!;
  return { serviceId: s.id, name: s.name, quantity: qty, price: s.price };
};

const hist = (steps: [BookingStatus, number, number][]): StatusHistory[] =>
  steps.map(([status, d, h]) => ({ status, at: isoAt(d, h, 0) }));

export const bookings: RawBooking[] = [
  { id: 'bk-1', bookingCode: 'MC-KMG-0142', userId: 'u-1', vehicleId: 'v-2', branchId: 'br-jkt',
    bookingDate: isoDay(0), bookingTime: '09:00', status: 'IN_SERVICE', notes: 'Ada bunyi kasar saat akselerasi.',
    services: [svc('sv-2'), svc('sv-3')], mechanic: mechanics[0], createdAt: isoAt(-2, 10),
    statusHistory: hist([['PENDING', -2, 10], ['CONFIRMED', -2, 13], ['ARRIVED', 0, 9], ['IN_SERVICE', 0, 10]]) },
  { id: 'bk-2', bookingCode: 'MC-DPK-0087', userId: 'u-1', vehicleId: 'v-1', branchId: 'br-dpk',
    bookingDate: isoDay(1), bookingTime: '13:00', status: 'CONFIRMED', services: [svc('sv-1'), svc('sv-6')], createdAt: isoAt(-1, 16),
    statusHistory: hist([['PENDING', -1, 16], ['CONFIRMED', -1, 17]]) },
  { id: 'bk-3', bookingCode: 'MC-BGR-0033', userId: 'u-1', vehicleId: 'v-1', branchId: 'br-bgr',
    bookingDate: isoDay(-1), bookingTime: '10:00', status: 'WAITING_PAYMENT', services: [svc('sv-5')], mechanic: mechanics[0],
    invoiceId: 'inv-1', createdAt: isoAt(-4, 9),
    statusHistory: hist([['PENDING', -4, 9], ['CONFIRMED', -4, 11], ['ARRIVED', -1, 10], ['IN_SERVICE', -1, 10], ['WAITING_PAYMENT', -1, 14]]) },
  { id: 'bk-4', bookingCode: 'MC-DPK-0041', userId: 'u-1', vehicleId: 'v-1', branchId: 'br-dpk',
    bookingDate: isoDay(-45), bookingTime: '11:00', status: 'COMPLETED', services: [svc('sv-2'), svc('sv-6')], mechanic: mechanics[1],
    invoiceId: 'inv-2', reviewed: true, createdAt: isoAt(-48, 9),
    statusHistory: hist([['PENDING', -48, 9], ['CONFIRMED', -48, 10], ['ARRIVED', -45, 11], ['IN_SERVICE', -45, 11], ['WAITING_PAYMENT', -45, 14], ['COMPLETED', -45, 15]]) },
  { id: 'bk-5', bookingCode: 'MC-BGR-0012', userId: 'u-1', vehicleId: 'v-2', branchId: 'br-bgr',
    bookingDate: isoDay(-110), bookingTime: '09:00', status: 'COMPLETED', services: [svc('sv-4')], mechanic: mechanics[0],
    invoiceId: 'inv-3', reviewed: false, createdAt: isoAt(-112, 9),
    statusHistory: hist([['PENDING', -112, 9], ['CONFIRMED', -112, 10], ['ARRIVED', -110, 9], ['IN_SERVICE', -110, 9], ['WAITING_PAYMENT', -110, 12], ['COMPLETED', -110, 12]]) },
  { id: 'bk-6', bookingCode: 'MC-KMG-0101', userId: 'u-1', vehicleId: 'v-2', branchId: 'br-jkt',
    bookingDate: isoDay(-20), bookingTime: '15:00', status: 'CANCELLED', services: [svc('sv-8')], createdAt: isoAt(-22, 9),
    statusHistory: [...hist([['PENDING', -22, 9], ['CONFIRMED', -22, 10]]), { status: 'CANCELLED', at: isoAt(-21, 8), note: 'Dibatalkan oleh customer' }] },
  { id: 'bk-7', bookingCode: 'MC-KMG-0008', userId: 'u-1', vehicleId: 'v-1', branchId: 'br-jkt',
    bookingDate: isoDay(-200), bookingTime: '10:00', status: 'COMPLETED', services: [svc('sv-1'), svc('sv-3')], mechanic: mechanics[2],
    invoiceId: 'inv-4', reviewed: true, createdAt: isoAt(-203, 9),
    statusHistory: hist([['PENDING', -203, 9], ['CONFIRMED', -203, 10], ['ARRIVED', -200, 10], ['IN_SERVICE', -200, 10], ['WAITING_PAYMENT', -200, 12], ['COMPLETED', -200, 12]]) },
];

const mkInvoice = (p: Omit<Invoice, 'subtotal' | 'tax' | 'total'>): Invoice => {
  const subtotal = p.items.reduce((a, i) => a + i.price * i.quantity, 0);
  const tax = Math.round(subtotal * 0.11);
  return { ...p, subtotal, tax, total: subtotal + tax };
};

export const invoices: Invoice[] = [
  mkInvoice({ id: 'inv-1', invoiceNumber: 'INV-2611-0033', bookingId: 'bk-3', bookingCode: 'MC-BGR-0033', branchName: 'MotoCare Bogor - Baranangsiang',
    vehicleLabel: 'Honda Vario 160 • B 4821 KJH', issuedAt: isoAt(-1, 14), status: 'UNPAID',
    items: [{ type: 'SERVICE', name: 'Servis CVT', quantity: 1, price: 220000 }, { type: 'SPAREPART', name: 'Roller CVT Set', quantity: 1, price: 85000 }, { type: 'SPAREPART', name: 'V-Belt Original', quantity: 1, price: 145000 }] }),
  mkInvoice({ id: 'inv-2', invoiceNumber: 'INV-2610-0041', bookingId: 'bk-4', bookingCode: 'MC-DPK-0041', branchName: 'MotoCare Depok - Margonda',
    vehicleLabel: 'Honda Vario 160 • B 4821 KJH', issuedAt: isoAt(-45, 15), status: 'PAID', paidAt: isoAt(-45, 15), paymentMethod: 'QRIS',
    items: [{ type: 'SERVICE', name: 'Servis Berkala', quantity: 1, price: 150000 }, { type: 'SERVICE', name: 'Ganti Kampas Rem', quantity: 1, price: 90000 }, { type: 'SPAREPART', name: 'Oli MPX2 0.8L', quantity: 1, price: 52000 }, { type: 'SPAREPART', name: 'Kampas Rem Depan', quantity: 1, price: 65000 }] }),
  mkInvoice({ id: 'inv-3', invoiceNumber: 'INV-2607-0012', bookingId: 'bk-5', bookingCode: 'MC-BGR-0012', branchName: 'MotoCare Bogor - Baranangsiang',
    vehicleLabel: 'Yamaha NMAX 155 • B 3377 TXR', issuedAt: isoAt(-110, 12), status: 'PAID', paidAt: isoAt(-110, 12), paymentMethod: 'TRANSFER',
    items: [{ type: 'SERVICE', name: 'Tune Up', quantity: 1, price: 175000 }, { type: 'SPAREPART', name: 'Busi Iridium', quantity: 1, price: 95000 }] }),
  mkInvoice({ id: 'inv-4', invoiceNumber: 'INV-2605-0008', bookingId: 'bk-7', bookingCode: 'MC-KMG-0008', branchName: 'MotoCare Jakarta - Kemang',
    vehicleLabel: 'Honda Vario 160 • B 4821 KJH', issuedAt: isoAt(-200, 12), status: 'PAID', paidAt: isoAt(-200, 12), paymentMethod: 'CASH',
    items: [{ type: 'SERVICE', name: 'Servis Ringan', quantity: 1, price: 85000 }, { type: 'SERVICE', name: 'Ganti Oli Mesin', quantity: 1, price: 65000 }, { type: 'SPAREPART', name: 'Oli MPX2 0.8L', quantity: 1, price: 52000 }] }),
];

export const payments: Payment[] = invoices
  .filter((i) => i.status === 'PAID')
  .map((i) => ({ id: 'pay-' + i.id, invoiceId: i.id, invoiceNumber: i.invoiceNumber, amount: i.total, method: i.paymentMethod!, status: 'SUCCESS' as const, paidAt: i.paidAt! }));

export const serviceRecords: ServiceRecord[] = [
  { id: 'sr-1', bookingId: 'bk-4', bookingCode: 'MC-DPK-0041', vehicleId: 'v-1', branchId: 'br-dpk', branchName: 'MotoCare Depok - Margonda',
    mechanicName: 'Andi Saputra', mileage: 15200, completedAt: isoAt(-45, 15), diagnosis: 'Oli mesin kotor, kampas rem depan menipis.',
    notes: 'Disarankan cek CVT pada 3.000 km berikutnya.', total: 357000,
    items: [{ type: 'SERVICE', name: 'Servis Berkala', quantity: 1, price: 150000 }, { type: 'SERVICE', name: 'Ganti Kampas Rem', quantity: 1, price: 90000 }, { type: 'SPAREPART', name: 'Oli MPX2 0.8L', quantity: 1, price: 52000 }, { type: 'SPAREPART', name: 'Kampas Rem Depan', quantity: 1, price: 65000 }] },
  { id: 'sr-2', bookingId: 'bk-5', bookingCode: 'MC-BGR-0012', vehicleId: 'v-2', branchId: 'br-bgr', branchName: 'MotoCare Bogor - Baranangsiang',
    mechanicName: 'Budi Santoso', mileage: 28900, completedAt: isoAt(-110, 12), diagnosis: 'Busi aus, setelan klep longgar.', total: 270000,
    items: [{ type: 'SERVICE', name: 'Tune Up', quantity: 1, price: 175000 }, { type: 'SPAREPART', name: 'Busi Iridium', quantity: 1, price: 95000 }] },
  { id: 'sr-3', bookingId: 'bk-7', bookingCode: 'MC-KMG-0008', vehicleId: 'v-1', branchId: 'br-jkt', branchName: 'MotoCare Jakarta - Kemang',
    mechanicName: 'Dedi Kurniawan', mileage: 9800, completedAt: isoAt(-200, 12), diagnosis: 'Kondisi baik, servis rutin pertama.', total: 202000,
    items: [{ type: 'SERVICE', name: 'Servis Ringan', quantity: 1, price: 85000 }, { type: 'SERVICE', name: 'Ganti Oli Mesin', quantity: 1, price: 65000 }, { type: 'SPAREPART', name: 'Oli MPX2 0.8L', quantity: 1, price: 52000 }] },
];

export const notifications: AppNotification[] = [
  { id: 'n-1', type: 'BOOKING', title: 'Motor Anda sedang dikerjakan', body: 'NMAX 155 sedang ditangani mekanik Budi di cabang Kemang.', createdAt: isoAt(0, 10), read: false },
  { id: 'n-2', type: 'PAYMENT', title: 'Invoice menunggu pembayaran', body: 'Invoice INV-2611-0033 sebesar Rp 501.000 siap dibayar.', createdAt: isoAt(-1, 14), read: false },
  { id: 'n-3', type: 'BOOKING', title: 'Booking dikonfirmasi', body: 'Booking MC-DPK-0087 di Depok besok pukul 13:00 sudah dikonfirmasi.', createdAt: isoAt(-1, 17), read: true },
  { id: 'n-4', type: 'REMINDER', title: 'Waktunya ganti oli', body: 'Vario 160 Anda sudah mencapai 2.800 km sejak ganti oli terakhir.', createdAt: isoAt(-3, 8), read: true },
  { id: 'n-5', type: 'PROMO', title: 'Diskon 20% Servis CVT', body: 'Khusus akhir pekan ini di semua cabang MotoCare.', createdAt: isoAt(-5, 9), read: true },
];

export const reminders: MaintenanceReminder[] = [
  { id: 'r-1', vehicleId: 'v-1', vehicleLabel: 'Honda Vario 160', title: 'Ganti oli mesin', dueDate: isoDay(5), dueMileage: 21000, status: 'UPCOMING' },
  { id: 'r-2', vehicleId: 'v-2', vehicleLabel: 'Yamaha NMAX 155', title: 'Servis berkala 33.000 km', dueDate: isoDay(-3), dueMileage: 33000, status: 'OVERDUE' },
  { id: 'r-3', vehicleId: 'v-2', vehicleLabel: 'Yamaha NMAX 155', title: 'Cek kampas rem', dueDate: isoDay(20), status: 'UPCOMING' },
];
