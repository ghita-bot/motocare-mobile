import type { Invoice, Payment } from '@/types';
import { http, list } from './http';
import { mapInvoice, mapPayment, type Row } from './adapters';
export const invoiceService = {
  list: async (): Promise<Invoice[]> => (await list<Row>('/invoices')).map(mapInvoice),
  get: async (id: string): Promise<Invoice> => mapInvoice(await http<Row>(`/invoices/${id}`)),
};
export const paymentService = {
  list: async (): Promise<Payment[]> => (await list<Row>('/payments')).map(mapPayment),
};
