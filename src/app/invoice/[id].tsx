import { useState } from 'react';
import { Alert, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { colors } from '@/constants/theme';
import { invoiceService, paymentService } from '@/services/invoiceService';
import { useFetch } from '@/hooks/useFetch';
import { formatDateTime, formatRupiah } from '@/utils/format';
import type { PaymentMethod } from '@/types';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import SectionHeader from '@/components/ui/SectionHeader';
import LoadingView from '@/components/ui/LoadingView';
import PaymentMethodSheet from '@/components/invoice/PaymentMethodSheet';
import AnimatedItem from '@/components/reactbits/AnimatedItem';
import CountUp from '@/components/reactbits/CountUp';
import { formatNumber } from '@/utils/format';

export default function InvoiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: inv, loading, reload } = useFetch(() => invoiceService.get(id), [id]);
  const [method, setMethod] = useState<PaymentMethod | null>(null);
  const [paying, setPaying] = useState(false);

  const pay = async () => {
    if (!method) return;
    try {
      setPaying(true);
      await paymentService.pay({ invoiceId: id, method });
      await reload();
    } catch (e) {
      Alert.alert('Pembayaran gagal', e instanceof Error ? e.message : 'Coba lagi');
    } finally {
      setPaying(false);
    }
  };

  const paid = inv?.status === 'PAID';

  return (
    <ScreenContainer
      header={<AppHeader title="Detail Invoice" subtitle={inv?.invoiceNumber} />}
      footer={inv && !paid && <Button title={method ? `Bayar ${formatRupiah(inv.total)}` : 'Pilih metode pembayaran'} icon="lock-closed" disabled={!method} loading={paying} onPress={pay} />}
    >
      {loading || !inv ? <LoadingView /> : (
        <View style={{ gap: 20 }}>
          <AnimatedItem>
            <Card style={{ alignItems: 'center', gap: 6, paddingVertical: 24 }}>
              {paid ? (
                <Animated.View entering={ZoomIn.springify()}><Ionicons name="checkmark-circle" size={52} color={colors.success} /></Animated.View>
              ) : <Ionicons name="time" size={52} color={colors.accent} />}
              <AppText variant="caption" color={colors.textMuted}>{paid ? `Lunas • ${inv.paidAt ? formatDateTime(inv.paidAt) : ''}` : 'Total Tagihan'}</AppText>
              <CountUp to={inv.total} prefix="Rp " format={formatNumber} style={{ fontSize: 34, color: paid ? colors.success : colors.primary }} />
              <AppText variant="caption" color={colors.textDim}>{inv.vehicleLabel}</AppText>
              <AppText variant="caption" color={colors.textDim}>{inv.branchName}</AppText>
            </Card>
          </AnimatedItem>

          <AnimatedItem index={1}>
            <SectionHeader title="Rincian" />
            <Card style={{ gap: 12 }}>
              {inv.items.map((it, i) => (
                <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
                  <View style={{ flex: 1 }}>
                    <AppText variant="bodyMd">{it.name}</AppText>
                    <AppText variant="tiny" color={colors.textDim}>{it.type === 'SERVICE' ? 'Jasa' : 'Sparepart'} • x{it.quantity}</AppText>
                  </View>
                  <AppText variant="bodyMd">{formatRupiah(it.price * it.quantity)}</AppText>
                </View>
              ))}
              <View style={{ height: 1, backgroundColor: colors.border }} />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <AppText variant="body" color={colors.textMuted}>Subtotal</AppText>
                <AppText variant="bodyMd">{formatRupiah(inv.subtotal)}</AppText>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <AppText variant="body" color={colors.textMuted}>PPN 11%</AppText>
                <AppText variant="bodyMd">{formatRupiah(inv.tax)}</AppText>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <AppText variant="h3">Total</AppText>
                <AppText variant="h3" color={colors.primary}>{formatRupiah(inv.total)}</AppText>
              </View>
            </Card>
          </AnimatedItem>

          {paid ? (
            <AnimatedItem index={2}>
              <Card style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <AppText variant="body" color={colors.textMuted}>Metode Pembayaran</AppText>
                <AppText variant="bodyMd">{inv.paymentMethod}</AppText>
              </Card>
            </AnimatedItem>
          ) : (
            <AnimatedItem index={2}>
              <SectionHeader title="Metode Pembayaran" />
              <PaymentMethodSheet value={method} onChange={setMethod} />
            </AnimatedItem>
          )}
        </View>
      )}
    </ScreenContainer>
  );
}
