import { View } from 'react-native';
import { useBookingDraft } from '@/store/bookingDraftStore';
import { branchService } from '@/services/branchService';
import { useFetch } from '@/hooks/useFetch';
import DatePicker from '@/components/booking/DatePicker';
import SlotPicker from '@/components/booking/SlotPicker';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import AppText from '@/components/ui/AppText';
import { colors } from '@/constants/theme';

export default function ScheduleStep() {
  const { branchId, date, time, setDate, setTime } = useBookingDraft();
  const { data, loading, error, reload } = useFetch(() => (date ? branchService.availability(branchId!, date) : Promise.resolve([])), [branchId, date]);

  if (error) return <EmptyState title="Gagal memuat data" subtitle={error} actionLabel="Coba Lagi" onAction={reload} />;

  return (
    <View style={{ gap: 18 }}>
      <View style={{ gap: 10 }}>
        <AppText variant="h3">Pilih Tanggal</AppText>
        <DatePicker value={date} onChange={setDate} />
      </View>
      <View style={{ gap: 10 }}>
        <AppText variant="h3">Pilih Jam</AppText>
        {!date ? (
          <AppText variant="body" color={colors.textDim}>Pilih tanggal terlebih dahulu untuk melihat slot tersedia.</AppText>
        ) : loading ? (
          <LoadingView height={160} />
        ) : data?.length ? (
          <SlotPicker slots={data} value={time} onChange={setTime} />
        ) : (
          <EmptyState icon="calendar-outline" title="Tidak ada slot" />
        )}
      </View>
    </View>
  );
}
