import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { colors } from '@/constants/theme';
import { invoiceService } from '@/services/invoiceService';
import { useFetch } from '@/hooks/useFetch';
import { formatDateTime, formatRupiah, formatNumber } from '@/utils/format';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import SectionHeader from '@/components/ui/SectionHeader';
import LoadingView from '@/components/ui/LoadingView';
import AnimatedItem from '@/components/reactbits/AnimatedItem';
import CountUp from '@/components/reactbits/CountUp';

export default function InvoiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: inv, loading, error, reload } = useFetch(() => invoiceService.get(id), [id]);
  const paid = inv?.status === 'PAID';

  return (
    <ScreenContainer
      header={<AppHeader title="Detail Invoice" subtitle={inv?.invoiceNumber} />}
      error={error} onRetry={reload}
      footer={inv && !paid && <Button title="Perbarui Status Pembayaran" icon="refresh" onPress={reload} />}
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
                <AppText variant="body" color={colors.textMuted}>Pajak</AppText>
                <AppText variant="bodyMd">{formatRupiah(inv.tax)}</AppText>
              </View>
              {!!inv.paidAmount && !paid && <View style={{ gap: 10 }}><View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><AppText>Sudah Dibayar</AppText><AppText>{formatRupiah(inv.paidAmount)}</AppText></View><View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><AppText>Sisa Tagihan</AppText><AppText>{formatRupiah(inv.balance ?? inv.total)}</AppText></View></View>}
              {!!inv.discount && <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><AppText>Diskon</AppText><AppText>{formatRupiah(inv.discount)}</AppText></View>}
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
              <Card><AppText variant="body">Pembayaran dilakukan melalui petugas {inv.branchName}. Status tagihan diperbarui setelah pembayaran dicatat oleh admin.</AppText></Card>
            </AnimatedItem>
          )}
        </View>
      )}
    </ScreenContainer>
  );
}
