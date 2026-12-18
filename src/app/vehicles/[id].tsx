import { Alert, View } from 'react-native';
import Glass from '@/components/ui/Glass';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { colors } from '@/constants/theme';
import { vehicleService } from '@/services/vehicleService';
import { useBookingDraft } from '@/store/bookingDraftStore';
import { useFetch } from '@/hooks/useFetch';
import { formatKm, formatNumber } from '@/utils/format';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import PressableScale from '@/components/ui/PressableScale';
import TiltCard from '@/components/reactbits/TiltCard';
import CountUp from '@/components/reactbits/CountUp';
import AnimatedItem from '@/components/reactbits/AnimatedItem';
import ServiceHistoryItem from '@/components/vehicle/ServiceHistoryItem';

export default function VehicleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const vehicle = useFetch(() => vehicleService.get(id), [id]);
  const history = useFetch(() => vehicleService.serviceHistory(id), [id]);
  const setVehicle = useBookingDraft((s) => s.setVehicle);
  const v = vehicle.data;

  const confirmDelete = () =>
    Alert.alert('Hapus kendaraan?', 'Riwayat servis kendaraan ini tetap tersimpan di sistem.', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive', onPress: async () => { await vehicleService.remove(id); router.back(); } },
    ]);

  const icon = (name: 'create-outline' | 'trash-outline', onPress: () => void, color: string) => (
    <PressableScale onPress={onPress} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border }}>
      <Ionicons name={name} size={18} color={color} />
    </PressableScale>
  );

  return (
    <ScreenContainer error={vehicle.error || history.error} onRetry={() => { vehicle.refetch(); history.refetch(); }}
      header={<AppHeader title="Detail Kendaraan" right={v && <View style={{ flexDirection: 'row', gap: 8 }}>{icon('create-outline', () => router.push(`/vehicles/edit/${id}`), colors.text)}{icon('trash-outline', confirmDelete, colors.danger)}</View>} />}
      footer={v && <Button title="Booking Servis untuk Motor Ini" icon="calendar" onPress={() => { setVehicle(v.id); router.push('/booking/new'); }} />}
    >
      {!v ? <LoadingView /> : (
        <>
          <AnimatedItem>
            <TiltCard>
              <Glass radius={26} intensity={36} style={{ padding: 22, gap: 18 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View>
                    <AppText variant="caption" color={colors.textMuted}>{v.brand}</AppText>
                    <AppText variant="h1">{v.model}</AppText>
                  </View>
                  <Ionicons name="bicycle-outline" size={48} color={colors.textMuted} />
                </View>
                <View style={{ alignSelf: 'flex-start', backgroundColor: colors.text, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8 }}>
                  <AppText variant="h3" color="#0A0A0F" style={{ letterSpacing: 2 }}>{v.licensePlate}</AppText>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View>
                    <AppText variant="caption" color={colors.textDim}>Odometer</AppText>
                    <CountUp to={v.mileage} suffix=" km" format={formatNumber} style={{ color: colors.text, fontSize: 24 }} />
                  </View>
                  <View>
                    <AppText variant="caption" color={colors.textDim}>Tahun</AppText>
                    <AppText variant="h2">{v.year}</AppText>
                  </View>
                  <View>
                    <AppText variant="caption" color={colors.textDim}>Warna</AppText>
                    <AppText variant="h2">{v.color}</AppText>
                  </View>
                </View>
              </Glass>
            </TiltCard>
            <AppText variant="tiny" color={colors.textDim} align="center" style={{ marginTop: 8 }}>Geser kartu untuk memiringkan • {formatKm(v.mileage)} tercatat</AppText>
          </AnimatedItem>

          <View style={{ marginTop: 28, gap: 12 }}>
            <SectionHeader title="Riwayat Servis" />
            {history.loading ? <LoadingView height={120} /> : !history.data?.length ? (
              <EmptyState icon="document-text-outline" title="Belum ada riwayat" subtitle="Riwayat dari semua cabang akan muncul di sini." />
            ) : history.data.map((r, i) => <AnimatedItem key={r.id} index={i}><ServiceHistoryItem record={r} /></AnimatedItem>)}
          </View>
        </>
      )}
    </ScreenContainer>
  );
}
