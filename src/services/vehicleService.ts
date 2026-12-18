import type { Vehicle, ServiceRecord } from '@/types';
import { http, list } from './http';
import { mapVehicle, vehicleBody, mapRecord, type Row } from './adapters';
export type VehicleInput = Omit<Vehicle, 'id' | 'userId'>;
export const vehicleService = {
  list: async (): Promise<Vehicle[]> => (await list<Row>('/vehicles')).map(mapVehicle),
  get: async (id: string): Promise<Vehicle> => mapVehicle(await http<Row>(`/vehicles/${id}`)),
  create: async (p: VehicleInput): Promise<Vehicle> => mapVehicle(await http<Row>('/vehicles', { method: 'POST', body: vehicleBody(p) })),
  update: async (id: string, p: Partial<VehicleInput>): Promise<Vehicle> => mapVehicle(await http<Row>(`/vehicles/${id}`, { method: 'PATCH', body: vehicleBody(p) })),
  remove: (id: string): Promise<void> => http(`/vehicles/${id}`, { method: 'DELETE' }),
  serviceHistory: async (id: string): Promise<ServiceRecord[]> => (await list<Row>(`/vehicles/${id}/service-history`)).map(mapRecord),
};
