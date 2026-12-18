import EmptyState from '@/components/ui/EmptyState';
import { View } from 'react-native';
import { useBookingDraft } from '@/store/bookingDraftStore';
import { branchService } from '@/services/branchService';
import { useFetch } from '@/hooks/useFetch';
import ServiceCard from '@/components/service/ServiceCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';
import LoadingView from '@/components/ui/LoadingView';
import AppText from '@/components/ui/AppText';
import { colors } from '@/constants/theme';
import { formatDuration, formatRupiah } from '@/utils/format';

export default function ServiceStep() {
  const { branchId, serviceIds, toggleService } = useBookingDraft();
  const { data, loading, error, reload } = useFetch(() => branchService.services(branchId!), [branchId]);

  if (loading && !data) return <LoadingView />;
  const picked = data?.filter((s) => serviceIds.includes(s.id)) ?? [];

  if (error) return <EmptyState title="Gagal memuat data" subtitle={error} actionLabel="Coba Lagi" onAction={reload} />;

  return (
    <View style={{ gap: 12 }}>
      <AppText variant="body" color={colors.textMuted}>Pilih satu atau lebih layanan yang tersedia di cabang ini.</AppText>
      {picked.length > 0 && (
        <View style={{ backgroundColor: colors.primarySoft, borderRadius: 14, padding: 12, flexDirection: 'row', justifyContent: 'space-between' }}>
          <AppText variant="label" color={colors.primary}>{picked.length} layanan • {formatDuration(picked.reduce((a, s) => a + s.durationMinutes, 0))}</AppText>
          <AppText variant="label" color={colors.primary}>{formatRupiah(picked.reduce((a, s) => a + s.price, 0))}</AppText>
        </View>
      )}
      {data?.map((s, i) => (
        <AnimatedItem key={s.id} index={i}>
          <ServiceCard service={s} selected={serviceIds.includes(s.id)} onPress={() => toggleService(s.id)} />
        </AnimatedItem>
      ))}
    </View>
  );
}
