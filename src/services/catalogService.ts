import type { Service } from '@/types';
import { http, list } from './http';
import { mapService, type Row } from './adapters';
export const catalogService = {
  list: async (): Promise<Service[]> => (await list<Row>('/services')).map(mapService),
  get: async (id: string): Promise<Service> => mapService(await http<Row>(`/services/${id}`)),
};
