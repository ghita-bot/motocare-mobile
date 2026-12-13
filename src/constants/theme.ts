import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';
import type { BookingStatus } from '@/types';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export const colors = {
  bg: '#0C0D10',
  surface: '#16171B',
  surfaceAlt: 'rgba(255,255,255,0.06)',
  surfaceHigh: 'rgba(255,255,255,0.11)',
  border: 'rgba(255,255,255,0.09)',
  glass: 'rgba(255,255,255,0.05)',
  glassBorder: 'rgba(255,255,255,0.12)',
  glassSheen: 'rgba(255,255,255,0.10)',
  text: '#F4F4F5',
  textMuted: '#A1A1AA',
  textDim: '#71717A',
  primary: '#E0794D',
  primaryLight: '#EB9A76',
  primarySoft: 'rgba(224,121,77,0.14)',
  accent: '#D9A441',
  success: '#5FB37C',
  warning: '#D9A441',
  danger: '#D96A63',
  info: '#6C8EBF',
  white: '#FFFFFF',
};

export const gradients = {
  primary: ['#E0794D', '#E0794D'] as const,
  card: ['rgba(255,255,255,0.07)', 'rgba(255,255,255,0.02)'] as const,
  sunset: ['#E0794D', '#D9A441'] as const,
};

export const radius = { sm: 10, md: 14, lg: 20, xl: 28, full: 999 };
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const font = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
};

export const statusMeta: Record<
  BookingStatus,
  { label: string; color: string; bg: string; icon: IconName; desc: string }
> = {
  PENDING: { label: 'Menunggu', color: '#D9A441', bg: 'rgba(217,164,65,0.16)', icon: 'time-outline', desc: 'Menunggu konfirmasi dari admin cabang' },
  CONFIRMED: { label: 'Dikonfirmasi', color: '#6C8EBF', bg: 'rgba(108,142,191,0.16)', icon: 'checkmark-circle-outline', desc: 'Booking dikonfirmasi, datang sesuai jadwal' },
  ARRIVED: { label: 'Check-in', color: '#9A86C4', bg: 'rgba(154,134,196,0.16)', icon: 'location-outline', desc: 'Kendaraan sudah check-in di bengkel' },
  IN_SERVICE: { label: 'Dikerjakan', color: '#E0794D', bg: 'rgba(224,121,77,0.16)', icon: 'construct-outline', desc: 'Mekanik sedang mengerjakan motor Anda' },
  WAITING_PAYMENT: { label: 'Menunggu Bayar', color: '#D9B24A', bg: 'rgba(217,178,74,0.16)', icon: 'card-outline', desc: 'Servis selesai, silakan selesaikan pembayaran' },
  COMPLETED: { label: 'Selesai', color: '#5FB37C', bg: 'rgba(95,179,124,0.16)', icon: 'checkmark-done-outline', desc: 'Servis selesai dan sudah dibayar' },
  CANCELLED: { label: 'Dibatalkan', color: '#D96A63', bg: 'rgba(217,106,99,0.16)', icon: 'close-circle-outline', desc: 'Booking dibatalkan' },
};

export const BOOKING_FLOW: BookingStatus[] = [
  'PENDING',
  'CONFIRMED',
  'ARRIVED',
  'IN_SERVICE',
  'WAITING_PAYMENT',
  'COMPLETED',
];
