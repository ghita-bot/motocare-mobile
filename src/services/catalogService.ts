import type { Service } from '@/types';
import { USE_MOCK } from './config';
import { db } from '@/data/db';
import { http, mock, ApiError } from './http';

export const catalogService = {
  /** GET /services */
  list: (): Promise<Service[]> => (USE_MOCK ? mock(() => db.services) : http('/services')),

  /** GET /services/:id */
  get: (id: string): Promise<Service> =>
    USE_MOCK
      ? mock(() => {
          const s = db.services.find((x) => x.id === id);
          if (!s) throw new ApiError('Layanan tidak ditemukan', 404);
          return s;
        })
      : http(`/services/${id}`),
};
