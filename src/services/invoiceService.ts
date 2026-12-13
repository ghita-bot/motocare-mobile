import type { Invoice, Payment, PaymentMethod } from '@/types';
import { USE_MOCK } from './config';
import { db } from '@/data/db';
import { http, mock, ApiError } from './http';

export const invoiceService = {
  /** GET /invoices */
  list: (): Promise<Invoice[]> =>
    USE_MOCK ? mock(() => [...db.invoices].sort((a, b) => b.issuedAt.localeCompare(a.issuedAt))) : http('/invoices'),

  /** GET /invoices/:id */
  get: (id: string): Promise<Invoice> =>
    USE_MOCK
      ? mock(() => {
          const i = db.invoices.find((x) => x.id === id);
          if (!i) throw new ApiError('Invoice tidak ditemukan', 404);
          return i;
        })
      : http(`/invoices/${id}`),
};

export const paymentService = {
  /** GET /payments */
  list: (): Promise<Payment[]> =>
    USE_MOCK ? mock(() => [...db.payments].sort((a, b) => b.paidAt.localeCompare(a.paidAt))) : http('/payments'),

  /** POST /payments */
  pay: (p: { invoiceId: string; method: PaymentMethod }): Promise<Payment> =>
    USE_MOCK
      ? mock(() => {
          const inv = db.invoices.find((x) => x.id === p.invoiceId);
          if (!inv) throw new ApiError('Invoice tidak ditemukan', 404);
          if (inv.status === 'PAID') throw new ApiError('Invoice sudah dibayar', 400);
          const paidAt = new Date().toISOString();
          inv.status = 'PAID';
          inv.paidAt = paidAt;
          inv.paymentMethod = p.method;
          const bk = db.bookings.find((b) => b.id === inv.bookingId);
          if (bk) {
            bk.status = 'COMPLETED';
            bk.statusHistory = [...bk.statusHistory, { status: 'COMPLETED', at: paidAt }];
          }
          const pay: Payment = { id: 'pay-' + Date.now(), invoiceId: inv.id, invoiceNumber: inv.invoiceNumber, amount: inv.total, method: p.method, status: 'SUCCESS', paidAt };
          db.payments.unshift(pay);
          return pay;
        }, 1200)
      : http('/payments', { method: 'POST', body: p }),
};
