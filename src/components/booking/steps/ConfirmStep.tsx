import { View } from 'react-native';
import { useBookingDraft } from '@/store/bookingDraftStore';
import { branchService } from '@/services/branchService';
import { vehicleService } from '@/services/vehicleService';
import { useFetch } from '@/hooks/useFetch';
import BookingSummary from '@/components/booking/BookingSummary';
import LoadingView from '@/components/ui/LoadingView';
import Input from '@/components/ui/Input';
import AppText from '@/components/ui/AppText';
import { colors } from '@/constants/theme';

export default function ConfirmStep() {
  const { vehicleId, branchId, serviceIds, date, time, notes, setNotes } = useBookingDraft();
  const { data, loading } = useFetch(async () => {
    const [vehicle, branch, services] = await Promise.all([
      vehicleService.get(vehicleId!), branchService.get(branchId!), branchService.services(branchId!),
    ]);
    return { vehicle, branch, services: services.filter((s) => serviceIds.includes(s.id)) };
  }, [vehicleId, branchId, serviceIds.join(',')]);

  if (loading && !data) return <LoadingView />;

  return (
    <View style={{ gap: 14 }}>
      <AppText variant="body" color={colors.textMuted}>Periksa kembali detail booking Anda.</AppText>
      <BookingSummary vehicle={data?.vehicle} branch={data?.branch} services={data?.services ?? []} date={date} time={time} />
      <Input label="Catatan untuk mekanik (opsional)" placeholder="Contoh: ada bunyi kasar di bagian CVT" value={notes} onChangeText={setNotes} multiline style={{ minHeight: 70, textAlignVertical: 'top' }} />
    </View>
  );
}
