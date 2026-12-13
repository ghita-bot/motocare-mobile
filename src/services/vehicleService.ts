import type { Vehicle, ServiceRecord } from '@/types';
import { USE_MOCK } from './config';
import { db } from '@/data/db';
import { http, mock, ApiError } from './http';

export type VehicleInput = Omit<Vehicle, 'id' | 'userId'>;

export const vehicleService = {
  /** GET /vehicles */
  list: (): Promise<Vehicle[]> => (USE_MOCK ? mock(() => [...db.vehicles]) : http('/vehicles')),

  /** GET /vehicles/:id */
  get: (id: string): Promise<Vehicle> =>
    USE_MOCK
      ? mock(() => {
          const v = db.vehicles.find((x) => x.id === id);
          if (!v) throw new ApiError('Kendaraan tidak ditemukan', 404);
          return v;
        })
      : http(`/vehicles/${id}`),

  /** POST /vehicles */
  create: (p: VehicleInput): Promise<Vehicle> =>
    USE_MOCK
      ? mock(() => {
          const v: Vehicle = { ...p, id: 'v-' + Date.now(), userId: db.user.id };
          db.vehicles.push(v);
          return v;
        })
      : http('/vehicles', { method: 'POST', body: p }),

  /** PATCH /vehicles/:id */
  update: (id: string, p: Partial<VehicleInput>): Promise<Vehicle> =>
    USE_MOCK
      ? mock(() => {
          const i = db.vehicles.findIndex((x) => x.id === id);
          if (i < 0) throw new ApiError('Kendaraan tidak ditemukan', 404);
          db.vehicles[i] = { ...db.vehicles[i], ...p };
          return db.vehicles[i];
        })
      : http(`/vehicles/${id}`, { method: 'PATCH', body: p }),

  /** DELETE /vehicles/:id */
  remove: (id: string): Promise<void> =>
    USE_MOCK
      ? mock(() => {
          db.vehicles = db.vehicles.filter((x) => x.id !== id);
        })
      : http(`/vehicles/${id}`, { method: 'DELETE' }),

  /** GET /vehicles/:id/service-history  (lintas cabang) */
  serviceHistory: (id: string): Promise<ServiceRecord[]> =>
    USE_MOCK
      ? mock(() =>
          db.serviceRecords
            .filter((r) => r.vehicleId === id)
            .sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
        )
      : http(`/vehicles/${id}/service-history`),
};
