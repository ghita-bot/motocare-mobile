import { create } from 'zustand';

interface Draft {
  vehicleId: string | null;
  branchId: string | null;
  serviceIds: string[];
  date: string | null;
  time: string | null;
  notes: string;
  setVehicle: (id: string) => void;
  setBranch: (id: string) => void;
  toggleService: (id: string) => void;
  setServices: (ids: string[]) => void;
  setDate: (d: string) => void;
  setTime: (t: string) => void;
  setNotes: (n: string) => void;
  reset: () => void;
}

const initial = { vehicleId: null, branchId: null, serviceIds: [], date: null, time: null, notes: '' };

/** State sementara wizard booking (Pilih kendaraan -> cabang -> layanan -> jadwal -> konfirmasi) */
export const useBookingDraft = create<Draft>((set) => ({
  ...initial,
  setVehicle: (vehicleId) => set({ vehicleId }),
  // ganti cabang => layanan & jadwal direset karena ketersediaan berbeda per cabang
  setBranch: (branchId) => set({ branchId, serviceIds: [], date: null, time: null }),
  toggleService: (id) =>
    set((s) => ({ serviceIds: s.serviceIds.includes(id) ? s.serviceIds.filter((x) => x !== id) : [...s.serviceIds, id] })),
  setServices: (serviceIds) => set({ serviceIds }),
  setDate: (date) => set({ date, time: null }),
  setTime: (time) => set({ time }),
  setNotes: (notes) => set({ notes }),
  reset: () => set(initial),
}));
