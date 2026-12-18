import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { bookingService } from '@/services/bookingService';
import { useFetch } from '@/hooks/useFetch';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import Chip from '@/components/ui/Chip';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import BookingCard from '@/components/booking/BookingCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

const TABS = ['Aktif', 'Riwayat'] as const;

export default function BookingsScreen() {
  const { data, loading, refreshing, refetch, error } = useFetch(bookingService.list);
  const [tab, setTab] = useState<(typeof TABS)[number]>('Aktif');

  const list = (data ?? []).filter((b) => {
    const done = b.status === 'COMPLETED' || b.status === 'CANCELLED';
    return tab === 'Aktif' ? !done : done;
  });

  return (
    <ScreenContainer error={error} onRetry={refetch} tabbed header={<AppHeader title="Booking Saya" showBack={false} />} refreshing={refreshing} onRefresh={refetch}>
      <View style={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {TABS.map((t) => <Chip key={t} label={t} active={tab === t} onPress={() => setTab(t)} />)}
        </View>
        {loading ? <LoadingView /> : list.length === 0 ? (
          <EmptyState
            icon="calendar-outline"
            title={tab === 'Aktif' ? 'Belum ada booking aktif' : 'Belum ada riwayat'}
            subtitle="Booking servis di cabang mana pun hanya dalam beberapa langkah."
            actionLabel={tab === 'Aktif' ? 'Booking Sekarang' : undefined}
            onAction={() => router.push('/booking/new')}
          />
        ) : (
          list.map((b, i) => (
            <AnimatedItem key={b.id} index={i}><BookingCard booking={b} /></AnimatedItem>
          ))
        )}
      </View>
    </ScreenContainer>
  );
}
