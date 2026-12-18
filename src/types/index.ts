export type Role = 'CUSTOMER' | 'BRANCH_ADMIN' | 'SUPER_ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  avatarUrl?: string;
  defaultBranchId?: string;
  memberSince: string;
}

// Customer & Vehicle = data global (tanpa branch_id)
export interface Vehicle {
  id: string;
  userId: string;
  brand: string;
  model: string;
  licensePlate: string;
  year: number;
  color: string;
  mileage: number;
  photoUrl?: string;
  engineNumber?: string;
  frameNumber?: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  latitude: number;
  longitude: number;
  status: 'ACTIVE' | 'INACTIVE';
  openDays: string;
  openHours: string;
  distanceKm?: number;
  rating: number;
  reviewCount: number;
  facilities: string[];
  serviceIds: string[]; // branch_services
}

export type ServiceCategory =
  | 'Servis Rutin'
  | 'Mesin'
  | 'Rem & Suspensi'
  | 'Kelistrikan'
  | 'Body & Detailing';

export interface Service {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  price: number; // estimasi harga
  durationMinutes: number; // estimasi durasi
  icon: string;
  includes: string[];
  popular?: boolean;
}

export type BookingStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'ARRIVED'
  | 'IN_SERVICE'
  | 'WAITING_PAYMENT'
  | 'COMPLETED'
  | 'CANCELLED';

export interface BookingServiceItem {
  serviceId: string;
  name: string;
  quantity: number;
  price: number; // snapshot harga saat booking
}

export interface StatusHistory {
  status: BookingStatus;
  at: string; // ISO datetime
  note?: string;
}

export interface Mechanic {
  id: string;
  name: string;
  specialty: string;
  rating: number;
}

export interface Booking {
  id: string;
  bookingCode: string;
  userId: string;
  vehicleId: string;
  branchId: string;
  vehicle: Vehicle;
  branch: Branch;
  bookingDate: string; // YYYY-MM-DD
  bookingTime: string; // HH:mm
  status: BookingStatus;
  notes?: string;
  services: BookingServiceItem[];
  mechanic?: Mechanic;
  statusHistory: StatusHistory[];
  invoiceId?: string;
  reviewed?: boolean;
  createdAt: string;
}

export interface CreateBookingPayload {
  vehicleId: string;
  branchId: string;
  serviceIds: string[];
  bookingDate: string;
  bookingTime: string;
  notes?: string;
}

export interface TimeSlot {
  id?: string;
  time: string;
  capacity: number;
  booked: number;
  available: boolean;
}

export interface ServiceRecordItem {
  type: 'SERVICE' | 'SPAREPART';
  name: string;
  quantity: number;
  price: number;
}

export interface ServiceRecord {
  id: string;
  bookingId: string;
  bookingCode: string;
  vehicleId: string;
  branchId: string;
  branchName: string;
  mechanicName: string;
  mileage: number;
  diagnosis: string;
  notes?: string;
  completedAt: string;
  items: ServiceRecordItem[];
  total: number;
}

export type InvoiceStatus = 'UNPAID' | 'PAID';
export type PaymentMethod = 'QRIS' | 'TRANSFER' | 'EWALLET' | 'CASH' | 'CARD';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  bookingId: string;
  bookingCode: string;
  branchName: string;
  vehicleLabel: string;
  issuedAt: string;
  status: InvoiceStatus;
  items: ServiceRecordItem[];
  subtotal: number;
  discount?: number;
  paidAmount?: number;
  balance?: number;
  tax: number;
  total: number;
  paidAt?: string;
  paymentMethod?: PaymentMethod;
}

export interface Payment {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  amount: number;
  method: PaymentMethod;
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  paidAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  type: 'BOOKING' | 'PAYMENT' | 'REMINDER' | 'PROMO';
  createdAt: string;
  read: boolean;
}

export interface MaintenanceReminder {
  id: string;
  vehicleId: string;
  vehicleLabel: string;
  title: string;
  dueDate: string;
  dueMileage?: number;
  status: 'UPCOMING' | 'OVERDUE' | 'DONE';
}

export interface ReviewPayload {
  bookingId: string;
  rating: number;
  comment: string;
}
