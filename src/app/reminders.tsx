import { View } from 'react-native';
import { reminderService } from '@/services/miscService';
import { useFetch } from '@/hooks/useFetch';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import ReminderCard from '@/components/reminder/ReminderCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

export default function RemindersScreen() {
  const { data, loading, refreshing, refetch, error } = useFetch(reminderService.list);
  return (
    <ScreenContainer error={error} onRetry={refetch} header={<AppHeader title="Pengingat Perawatan" subtitle="Berdasarkan riwayat & odometer" />} refreshing={refreshing} onRefresh={refetch}>
      <View style={{ gap: 12 }}>
        {loading ? <LoadingView /> : !data?.length ? <EmptyState icon="alarm-outline" title="Tidak ada pengingat" subtitle="Motor Anda dalam kondisi terawat 👍" /> :
          data.map((r, i) => <AnimatedItem key={r.id} index={i}><ReminderCard reminder={r} /></AnimatedItem>)}
      </View>
    </ScreenContainer>
  );
}
