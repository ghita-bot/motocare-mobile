import { useState } from 'react';
import { View } from 'react-native';
import { invoiceService, paymentService } from '@/services/invoiceService';
import { useFetch } from '@/hooks/useFetch';
import { colors } from '@/constants/theme';
import { formatDateTime, formatRupiah } from '@/utils/format';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import Chip from '@/components/ui/Chip';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import InvoiceCard from '@/components/invoice/InvoiceCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

const TABS = ['Invoice', 'Riwayat Bayar'] as const;

export default function InvoicesScreen() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Invoice');
  const invoices = useFetch(invoiceService.list);
  const payments = useFetch(paymentService.list);

  return (
    <ScreenContainer error={invoices.error || payments.error} onRetry={() => { invoices.refetch(); payments.refetch(); }} header={<AppHeader title="Invoice & Pembayaran" />} refreshing={invoices.refreshing} onRefresh={() => { invoices.refetch(); payments.refetch(); }}>
      <View style={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {TABS.map((t) => <Chip key={t} label={t} active={tab === t} onPress={() => setTab(t)} />)}
        </View>
        {tab === 'Invoice' ? (
          invoices.loading ? <LoadingView /> : !invoices.data?.length ? <EmptyState icon="receipt-outline" title="Belum ada invoice" /> :
          invoices.data.map((i, idx) => <AnimatedItem key={i.id} index={idx}><InvoiceCard invoice={i} /></AnimatedItem>)
        ) : (
          payments.loading ? <LoadingView /> : !payments.data?.length ? <EmptyState icon="card-outline" title="Belum ada pembayaran" /> :
          payments.data.map((p, idx) => (
            <AnimatedItem key={p.id} index={idx}>
              <Card style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ gap: 2 }}>
                  <AppText variant="h3">{p.invoiceNumber}</AppText>
                  <AppText variant="caption" color={colors.textMuted}>{p.method} • {formatDateTime(p.paidAt)}</AppText>
                </View>
                <AppText variant="h3" color={colors.success}>{formatRupiah(p.amount)}</AppText>
              </Card>
            </AnimatedItem>
          ))
        )}
      </View>
    </ScreenContainer>
  );
}
