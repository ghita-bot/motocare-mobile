import type { Branch } from '@/types';

const ALL = ['sv-1','sv-2','sv-3','sv-4','sv-5','sv-6','sv-7','sv-8','sv-9','sv-10','sv-11'];

export const branches: Branch[] = [
  { id: 'br-jkt', name: 'MotoCare Jakarta - Kemang', city: 'Jakarta', address: 'Jl. Kemang Raya No. 45, Jakarta Selatan', phone: '021-7190-1234',
    latitude: -6.2615, longitude: 106.8133, status: 'ACTIVE', openDays: 'Senin - Sabtu', openHours: '08:00 - 17:00', distanceKm: 3.2, rating: 4.8, reviewCount: 312,
    facilities: ['Ruang tunggu AC', 'WiFi gratis', 'Kopi & snack', 'Parkir luas'], serviceIds: ALL },
  { id: 'br-jkt2', name: 'MotoCare Jakarta - Kelapa Gading', city: 'Jakarta', address: 'Jl. Boulevard Raya Blok QA No. 8, Jakarta Utara', phone: '021-4584-5678',
    latitude: -6.1589, longitude: 106.9094, status: 'ACTIVE', openDays: 'Senin - Minggu', openHours: '08:00 - 18:00', distanceKm: 14.8, rating: 4.7, reviewCount: 198,
    facilities: ['Ruang tunggu AC', 'WiFi gratis', 'Musholla'], serviceIds: ALL.filter((s) => s !== 'sv-7') },
  { id: 'br-dpk', name: 'MotoCare Depok - Margonda', city: 'Depok', address: 'Jl. Margonda Raya No. 210, Depok', phone: '021-7788-4321',
    latitude: -6.3728, longitude: 106.8319, status: 'ACTIVE', openDays: 'Senin - Sabtu', openHours: '08:00 - 17:00', distanceKm: 19.5, rating: 4.6, reviewCount: 156,
    facilities: ['Ruang tunggu', 'WiFi gratis', 'Musholla', 'Parkir luas'], serviceIds: ALL.filter((s) => s !== 'sv-10') },
  { id: 'br-bgr', name: 'MotoCare Bogor - Baranangsiang', city: 'Bogor', address: 'Jl. Raya Pajajaran No. 112, Bogor', phone: '0251-835-9988',
    latitude: -6.6063, longitude: 106.8113, status: 'ACTIVE', openDays: 'Senin - Sabtu', openHours: '08:30 - 16:30', distanceKm: 42.1, rating: 4.5, reviewCount: 94,
    facilities: ['Ruang tunggu', 'Musholla'], serviceIds: ALL.filter((s) => !['sv-7', 'sv-10'].includes(s)) },
];
