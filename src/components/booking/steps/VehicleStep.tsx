import { View } from 'react-native';
import { router } from 'expo-router';
import { useBookingDraft } from '@/store/bookingDraftStore';
import { vehicleService } from '@/services/vehicleService';
import { useFetch } from '@/hooks/useFetch';
import VehicleCard from '@/components/vehicle/VehicleCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import AppText from '@/components/ui/AppText';
import { colors } from '@/constants/theme';

export default function VehicleStep() {
  const { vehicleId, setVehicle } = useBookingDraft();
  const { data, loading, error, reload } = useFetch(vehicleService.list);

  if (error) return <EmptyState title="Gagal memuat data" subtitle={error} actionLabel="Coba Lagi" onAction={reload} />;
  if (loading) return <LoadingView />;
  if (!data?.length) return <EmptyState icon="bicycle-outline" title="Belum ada kendaraan" subtitle="Tambahkan motor Anda terlebih dahulu." actionLabel="Tambah Kendaraan" onAction={() => router.push('/vehicles/add')} />;


  return (
    <View style={{ gap: 12 }}>
      <AppText variant="body" color={colors.textMuted}>Pilih motor yang akan diservis.</AppText>
      {data.map((v, i) => (
        <AnimatedItem key={v.id} index={i}>
          <VehicleCard vehicle={v} selected={vehicleId === v.id} onPress={() => setVehicle(v.id)} />
        </AnimatedItem>
      ))}
      <Button title="Tambah Kendaraan Baru" variant="secondary" icon="add" size="sm" onPress={() => router.push('/vehicles/add')} />
    </View>
  );
}
