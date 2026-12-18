import type { User, Vehicle, Branch, Service, Booking, BookingStatus, StatusHistory, Invoice, Payment, ServiceRecord, ServiceRecordItem, AppNotification, MaintenanceReminder } from '@/types';

// Eloquent wire objects are converted here; screen models stay camelCase.
export type Row = Record<string, any>;
const id = (v: unknown) => v == null ? '' : String(v);
const date = (v: unknown) => String(v ?? '').slice(0, 10);
const roles: Record<string, User['role']> = { customer: 'CUSTOMER', 'branch-admin': 'BRANCH_ADMIN', 'super-admin': 'SUPER_ADMIN' };
export const mapUser = (r: Row): User => ({ id: id(r.id), name: r.name, email: r.email, phone: r.phone ?? '', role: roles[r.roles?.[0]] ?? 'CUSTOMER', avatarUrl: r.avatar ?? undefined, defaultBranchId: r.default_branch_id ? id(r.default_branch_id) : undefined, memberSince: r.created_at ?? '' });
export const mapVehicle = (r: Row): Vehicle => ({ id: id(r.id), userId: id(r.user_id), brand: r.series ?? '', model: r.model ?? '', licensePlate: r.plate_number ?? '', year: Number(r.year), color: r.color ?? '', mileage: Number(r.odometer ?? 0), engineNumber: r.engine_number ?? '', frameNumber: r.frame_number ?? '' });
export const vehicleBody = (v: Partial<Vehicle>) => ({ series: v.brand, model: v.model, plate_number: v.licensePlate, year: v.year, color: v.color, odometer: v.mileage, engine_number: v.engineNumber, frame_number: v.frameNumber });
export const mapBranch = (r: Row): Branch => ({ id: id(r.id), name: r.name ?? '', address: r.address ?? '', city: r.city ?? '', phone: r.phone ?? '', latitude: Number(r.latitude ?? 0), longitude: Number(r.longitude ?? 0), status: r.status ? 'ACTIVE' : 'INACTIVE', openDays: 'Hubungi cabang untuk hari operasional', openHours: `${String(r.opening_time ?? '').slice(0, 5)} – ${String(r.closing_time ?? '').slice(0, 5)}`, rating: Number(r.reviews_avg_rating ?? r.rating ?? 0), reviewCount: Number(r.reviews_count ?? r.review_count ?? 0), facilities: r.facilities ?? [], serviceIds: (r.branch_services ?? []).filter((s: Row) => s.is_active).map((s: Row) => id(s.service_id)) });
export const mapService = (r: Row): Service => {
  const s = r.service ?? r;
  return { id: id(s.id), name: s.name, description: s.description ?? '', category: s.category?.name ?? 'Servis Rutin', price: Number(r.price ?? s.base_price ?? 0), durationMinutes: Number(r.duration_min ?? s.estimated_duration ?? 0), icon: 'construct-outline', includes: s.includes ?? [] };
};
const statuses: Record<string, BookingStatus> = { pending: 'PENDING', confirmed: 'CONFIRMED', waiting: 'ARRIVED', in_progress: 'IN_SERVICE', completed: 'COMPLETED', cancelled: 'CANCELLED' };
export const mapHistory = (r: Row): StatusHistory => ({ status: statuses[r.status] ?? 'PENDING', at: r.created_at, note: r.description ?? undefined });
export const mapBooking = (r: Row): Booking => ({
  id: id(r.id), bookingCode: r.booking_code, userId: id(r.vehicle?.user_id), vehicleId: id(r.vehicle_id), branchId: id(r.branch_id), vehicle: mapVehicle(r.vehicle ?? {}), branch: mapBranch(r.branch ?? {}),
  bookingDate: date(r.booking_slot?.slot_date), bookingTime: String(r.booking_slot?.start_time ?? '').slice(0, 5),
  status: r.status === 'in_progress' && r.invoice ? 'WAITING_PAYMENT' : statuses[r.status] ?? 'PENDING', notes: r.notes ?? undefined,
  services: (r.booking_services ?? []).map((s: Row) => ({ serviceId: id(s.service_id), name: s.service_name ?? s.service?.name ?? '', quantity: Number(s.qty), price: Number(s.price) })),
  mechanic: r.mechanic ? { id: id(r.mechanic.id), name: r.mechanic.name, specialty: r.mechanic.specialization ?? '', rating: 0 } : undefined,
  statusHistory: (r.histories ?? []).map(mapHistory), invoiceId: r.invoice ? id(r.invoice.id) : undefined, reviewed: !!r.review, createdAt: r.created_at,
});
const mapItem = (r: Row): ServiceRecordItem => ({ type: r.type === 'SPAREPART' ? 'SPAREPART' : 'SERVICE', name: r.description ?? r.name ?? '', quantity: Number(r.qty ?? 1), price: Number(r.unit_price ?? 0) });
export const mapInvoice = (r: Row): Invoice => {
  const b = r.booking ?? {}; const v = b.vehicle ?? {}; const payments = (r.payments ?? []).filter((p: Row) => p.status === 'success' || !p.status);
  const paidAmount = payments.reduce((sum: number, p: Row) => sum + Number(p.amount ?? 0), 0);
  return { id: id(r.id), invoiceNumber: r.invoice_number, bookingId: id(r.booking_id), bookingCode: b.booking_code ?? '', branchName: b.branch?.name ?? '', vehicleLabel: [v.series, v.model, v.plate_number].filter(Boolean).join(' • '), issuedAt: r.issued_at ?? r.created_at, status: r.status === 'paid' ? 'PAID' : 'UNPAID', items: (r.items ?? []).map((it: Row, index: number) => mapItem({ ...it, type: b.booking_services && index >= b.booking_services.length ? 'SPAREPART' : 'SERVICE' })), paidAmount, balance: Math.max(0, Number(r.grand_total) - paidAmount), subtotal: Number(r.subtotal), discount: Number(r.discount ?? 0), tax: Number(r.tax ?? 0), total: Number(r.grand_total), paidAt: r.status === 'paid' ? payments.at(-1)?.paid_at : undefined, paymentMethod: payments.at(-1)?.payment_method?.toUpperCase() };
};
export const mapPayment = (r: Row): Payment => ({ id: id(r.id), invoiceId: id(r.invoice_id), invoiceNumber: r.invoice?.invoice_number ?? '', amount: Number(r.amount), method: r.payment_method?.toUpperCase(), status: r.status?.toUpperCase(), paidAt: r.paid_at });
export const mapRecord = (b: Row): ServiceRecord => {
  const r = b.service_record ?? {}; const invoice = b.invoice ?? {};
  return { id: id(r.id), bookingId: id(b.id), bookingCode: b.booking_code, vehicleId: id(b.vehicle_id), branchId: id(b.branch_id), branchName: b.branch?.name ?? '', mechanicName: r.mechanic?.name ?? b.mechanic?.name ?? '', mileage: Number(r.after_odometer ?? 0), diagnosis: r.diagnosis ?? '', notes: r.work_notes ?? undefined, completedAt: r.finished_at ?? r.created_at, items: (invoice.items ?? []).map((it: Row, index: number) => mapItem({ ...it, type: b.booking_services && index >= b.booking_services.length ? 'SPAREPART' : 'SERVICE' })), total: Number(invoice.grand_total ?? 0) };
};
export const mapNotification = (r: Row): AppNotification => ({ id: id(r.id), title: r.title, body: r.message, type: r.booking_id ? 'BOOKING' : 'REMINDER', createdAt: r.created_at, read: !!r.is_read });
export const mapReminder = (r: Row): MaintenanceReminder => ({ id: id(r.vehicle_id), vehicleId: id(r.vehicle_id), vehicleLabel: r.plate_number, title: 'Jadwal perawatan berkala', dueDate: r.next_service_date ?? '', dueMileage: r.next_odometer ?? undefined, status: r.due ? 'OVERDUE' : 'UPCOMING' });
