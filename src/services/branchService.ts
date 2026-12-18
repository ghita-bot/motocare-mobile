import type { Branch, Service, TimeSlot } from '@/types';
import { http, list } from './http';
import { mapBranch, mapService, type Row } from './adapters';
export const branchService = {
  list: async (search?: string): Promise<Branch[]> => (await list<Row>('/branches', { q: search })).map(mapBranch),
  get: async (id: string): Promise<Branch> => mapBranch(await http<Row>(`/branches/${id}`)),
  services: async (id: string): Promise<Service[]> => (await list<Row>(`/branches/${id}/services`)).map(mapService),
  availability: async (id: string, date: string): Promise<TimeSlot[]> => (await http<Row[]>(`/branches/${id}/availability`, { query: { date } })).map(s => ({ id: String(s.id), time: s.start_time.slice(0, 5), capacity: Number(s.max_capacity), booked: Number(s.current_capacity), available: Number(s.remaining_capacity) > 0 })),
};
