import { useState } from 'react';
import { Alert, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { colors, statusMeta } from '@/constants/theme';
import { bookingService, bookingTotal } from '@/services/bookingService';
import { useFetch } from '@/hooks/useFetch';
import { formatDateLong, formatRupiah } from '@/utils/format';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import InfoRow from '@/components/ui/InfoRow';
import StatusBadge from '@/components/ui/StatusBadge';
import SectionHeader from '@/components/ui/SectionHeader';
import LoadingView from '@/components/ui/LoadingView';
import StatusTimeline from '@/components/booking/StatusTimeline';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: b, loading, refetch, refreshing, setData, error } = useFetch(() => bookingService.get(id), [id]);
  const [cancelling, setCancelling] = useState(false);

  const cancel = () =>
    Alert.alert('Batalkan booking?', 'Booking yang dibatalkan tidak dapat dikembalikan.', [
      { text: 'Tidak', style: 'cancel' },
      {
        text: 'Ya, Batalkan', style: 'destructive',
        onPress: async () => {
          try {
            setCancelling(true);
            setData(await bookingService.cancel(id));
          } catch (e) {
            Alert.alert('Gagal', e instanceof Error ? e.message : 'Tidak dapat membatalkan');
          } finally {
            setCancelling(false);
          }
        },
      },
    ]);

  let footer;
  if (b) {
    if (['PENDING', 'CONFIRMED'].includes(b.status)) footer = <Button title="Batalkan Booking" variant="danger" loading={cancelling} onPress={cancel} />;
    else if (b.status === 'WAITING_PAYMENT' && b.invoiceId) footer = <Button title="Lihat Tagihan" icon="card" onPress={() => router.push(`/invoice/${b.invoiceId}`)} />;
    else if (b.status === 'COMPLETED' && !b.reviewed) footer = <Button title="Beri Ulasan" icon="star" onPress={() => router.push(`/review/${b.id}`)} />;
    else if (b.status === 'COMPLETED' && b.invoiceId) footer = <Button title="Lihat Invoice" variant="secondary" icon="receipt" onPress={() => router.push(`/invoice/${b.invoiceId}`)} />;
  }

  return (
    <ScreenContainer error={error} onRetry={refetch} header={<AppHeader title="Detail Booking" subtitle={b?.bookingCode} />} footer={footer} refreshing={refreshing} onRefresh={refetch}>
      {loading || !b ? <LoadingView /> : (
        <View style={{ gap: 20 }}>
          <AnimatedItem>
            <SpotlightCard spotlightColor={statusMeta[b.status].color} style={{ gap: 10 }}>
              <StatusBadge status={b.status} />
              <AppText variant="h2">{b.vehicle.brand} {b.vehicle.model}</AppText>
              <AppText variant="body" color={colors.textMuted}>{statusMeta[b.status].desc}</AppText>
            </SpotlightCard>
          </AnimatedItem>

          <AnimatedItem index={1}>
            <SectionHeader title="Progres Servis" />
            <Card><StatusTimeline booking={b} /></Card>
          </AnimatedItem>

          <AnimatedItem index={2}>
            <SectionHeader title="Detail" />
            <Card style={{ paddingVertical: 8 }}>
              <InfoRow icon="storefront-outline" label="Cabang" value={b.branch.name.replace('MotoCare ', '')} />
              <InfoRow icon="calendar-outline" label="Jadwal" value={`${formatDateLong(b.bookingDate)}, ${b.bookingTime}`} />
              <InfoRow icon="card-outline" label="Plat Nomor" value={b.vehicle.licensePlate} />
              {b.mechanic && <InfoRow icon="construct-outline" label="Mekanik" value={`${b.mechanic.name} • ${b.mechanic.specialty}`} />}
              {b.notes && <InfoRow icon="chatbubble-outline" label="Catatan" value={b.notes} />}
            </Card>
          </AnimatedItem>

          <AnimatedItem index={3}>
            <SectionHeader title="Layanan" />
            <Card style={{ gap: 10 }}>
              {b.services.map((s) => (
                <View key={s.serviceId} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <AppText variant="body">{s.name}{s.quantity > 1 ? ` x${s.quantity}` : ''}</AppText>
                  <AppText variant="bodyMd">{formatRupiah(s.price * s.quantity)}</AppText>
                </View>
              ))}
              <View style={{ height: 1, backgroundColor: colors.border }} />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <AppText variant="h3">Estimasi Total</AppText>
                <AppText variant="h3" color={colors.primary}>{formatRupiah(bookingTotal(b))}</AppText>
              </View>
            </Card>
          </AnimatedItem>
        </View>
      )}
    </ScreenContainer>
  );
}
