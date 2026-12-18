import { router } from 'expo-router';
import { vehicleService } from '@/services/vehicleService';
import { useFetch } from '@/hooks/useFetch';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import Button from '@/components/ui/Button';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import VehicleCard from '@/components/vehicle/VehicleCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';
import { View } from 'react-native';

export default function VehiclesScreen() {
  const { data, loading, refreshing, refetch, error } = useFetch(vehicleService.list);
  return (
    <ScreenContainer error={error} onRetry={refetch}
      header={<AppHeader title="Kendaraan Saya" subtitle="Berlaku di semua cabang" />}
      footer={<Button title="Tambah Kendaraan" icon="add" onPress={() => router.push('/vehicles/add')} />}
      refreshing={refreshing}
      onRefresh={refetch}
    >
      <View style={{ gap: 14 }}>
        {loading ? <LoadingView /> : !data?.length ? (
          <EmptyState icon="bicycle-outline" title="Belum ada kendaraan" subtitle="Tambahkan motor untuk mulai booking servis." />
        ) : data.map((v, i) => <AnimatedItem key={v.id} index={i}><VehicleCard vehicle={v} /></AnimatedItem>)}
      </View>
    </ScreenContainer>
  );
}
