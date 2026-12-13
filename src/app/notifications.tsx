import { View } from 'react-native';
import { notificationService } from '@/services/miscService';
import { useFetch } from '@/hooks/useFetch';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import Button from '@/components/ui/Button';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import NotificationItem from '@/components/notification/NotificationItem';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

export default function NotificationsScreen() {
  const { data, loading, refreshing, refetch, reload } = useFetch(notificationService.list);
  const unread = (data ?? []).some((n) => !n.read);

  return (
    <ScreenContainer
      header={<AppHeader title="Notifikasi" right={unread ? <Button title="Baca semua" size="sm" variant="ghost" onPress={async () => { await notificationService.markAllRead(); reload(); }} /> : undefined} />}
      refreshing={refreshing}
      onRefresh={refetch}
    >
      <View style={{ gap: 10 }}>
        {loading ? <LoadingView /> : !data?.length ? <EmptyState icon="notifications-off-outline" title="Belum ada notifikasi" /> :
          data.map((n, i) => <AnimatedItem key={n.id} index={i}><NotificationItem item={n} /></AnimatedItem>)}
      </View>
    </ScreenContainer>
  );
}
