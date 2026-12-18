import { View } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { useFetch } from '@/hooks/useFetch';
import { bookingService } from '@/services/bookingService';
import { vehicleService } from '@/services/vehicleService';
import { invoiceService } from '@/services/invoiceService';
import { notificationService } from '@/services/miscService';
import { authService } from '@/services/authService';
import ScreenContainer from '@/components/ui/ScreenContainer';
import Card from '@/components/ui/Card';
import ProfileHeader from '@/components/profile/ProfileHeader';
import StatsRow from '@/components/profile/StatsRow';
import MenuItem from '@/components/profile/MenuItem';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const bookings = useFetch(bookingService.list);
  const vehicles = useFetch(vehicleService.list);
  const invoices = useFetch(invoiceService.list);
  const notifs = useFetch(notificationService.list);

  if (!user) return null;
  const done = (bookings.data ?? []).filter((b) => b.status === 'COMPLETED');
  const spent = (invoices.data ?? []).filter((i) => i.status === 'PAID').reduce((a, i) => a + i.total, 0);
  const branchesVisited = new Set(done.map((b) => b.branchId)).size;
  const unread = (notifs.data ?? []).filter((n) => !n.read).length;

  const doLogout = async () => {
    await authService.logout().catch(() => undefined);
    logout();
  };

  return (
    <ScreenContainer error={bookings.error || vehicles.error || invoices.error || notifs.error} onRetry={() => { bookings.refetch(); vehicles.refetch(); invoices.refetch(); notifs.refetch(); }} tabbed aurora>
      <ProfileHeader user={user} />
      <AnimatedItem index={1}>
        <StatsRow
          stats={[
            { label: 'Servis', value: done.length },
            { label: 'Cabang', value: branchesVisited },
            { label: 'Total Biaya', value: spent, prefix: 'Rp ', compact: true },
          ]}
        />
      </AnimatedItem>

      <AnimatedItem index={2} style={{ marginTop: 20 }}>
        <Card style={{ paddingVertical: 4 }}>
          <MenuItem icon="person-outline" label="Edit Profil" onPress={() => router.push('/profile/edit')} />
          <MenuItem icon="lock-closed-outline" label="Ubah Password" onPress={() => router.push('/profile/password')} />
          <MenuItem icon="bicycle-outline" label="Kendaraan Saya" badge={String(vehicles.data?.length ?? '')} onPress={() => router.push('/vehicles')} />
          <MenuItem icon="storefront-outline" label="Cabang & Cabang Utama" onPress={() => router.push('/branches')} last />
        </Card>
      </AnimatedItem>

      <AnimatedItem index={3} style={{ marginTop: 16 }}>
        <Card style={{ paddingVertical: 4 }}>
          <MenuItem icon="receipt-outline" label="Invoice & Pembayaran" onPress={() => router.push('/invoice')} />
          <MenuItem icon="alarm-outline" label="Pengingat Perawatan" onPress={() => router.push('/reminders')} />
          <MenuItem icon="notifications-outline" label="Notifikasi" badge={unread ? String(unread) : undefined} onPress={() => router.push('/notifications')} last />
        </Card>
      </AnimatedItem>

      <AnimatedItem index={4} style={{ marginTop: 16 }}>
        <Card style={{ paddingVertical: 4 }}>
          <MenuItem icon="log-out-outline" label="Keluar" danger onPress={doLogout} last />
        </Card>
      </AnimatedItem>
      <View style={{ height: 8 }} />
    </ScreenContainer>
  );
}
