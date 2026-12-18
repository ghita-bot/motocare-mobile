import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { useFetch } from '@/hooks/useFetch';
import { bookingService } from '@/services/bookingService';
import { vehicleService } from '@/services/vehicleService';
import { catalogService } from '@/services/catalogService';
import { branchService } from '@/services/branchService';
import { notificationService, reminderService } from '@/services/miscService';
import ScreenContainer from '@/components/ui/ScreenContainer';
import SectionHeader from '@/components/ui/SectionHeader';
import AnimatedItem from '@/components/reactbits/AnimatedItem';
import HomeHeader from '@/components/home/HomeHeader';
import HeroCard from '@/components/home/HeroCard';
import ActiveBookingCard from '@/components/home/ActiveBookingCard';
import QuickActions from '@/components/home/QuickActions';
import ReminderBanner from '@/components/home/ReminderBanner';
import VehicleCard from '@/components/vehicle/VehicleCard';
import ServiceCard from '@/components/service/ServiceCard';
import BranchCard from '@/components/branch/BranchCard';
import type { BookingStatus } from '@/types';

const ACTIVE_ORDER: BookingStatus[] = ['IN_SERVICE', 'ARRIVED', 'WAITING_PAYMENT', 'CONFIRMED', 'PENDING'];

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user);
  const bookings = useFetch(bookingService.list);
  const vehicles = useFetch(vehicleService.list);
  const services = useFetch(catalogService.list);
  const branches = useFetch(() => branchService.list());
  const notifs = useFetch(notificationService.list);
  const reminders = useFetch(reminderService.list);

  const active = (bookings.data ?? [])
    .filter((b) => ACTIVE_ORDER.includes(b.status))
    .sort((a, b) => ACTIVE_ORDER.indexOf(a.status) - ACTIVE_ORDER.indexOf(b.status))[0];
  const unread = (notifs.data ?? []).filter((n) => !n.read).length;
  const urgent = (reminders.data ?? []).find((r) => r.status === 'OVERDUE') ?? (reminders.data ?? []).find((r) => r.status === 'UPCOMING');

  const refreshAll = () => [bookings, vehicles, services, branches, notifs, reminders].forEach((q) => q.refetch());

  return (
    <ScreenContainer error={bookings.error || vehicles.error || services.error || branches.error || notifs.error || reminders.error} onRetry={() => { bookings.refetch(); vehicles.refetch(); services.refetch(); branches.refetch(); notifs.refetch(); reminders.refetch(); }} tabbed aurora refreshing={bookings.refreshing} onRefresh={refreshAll}>
      <HomeHeader name={user?.name ?? 'Pengguna'} unread={unread} />

      <AnimatedItem index={0}><HeroCard /></AnimatedItem>

      {active && (
        <AnimatedItem index={1} style={{ marginTop: 20 }}>
          <ActiveBookingCard booking={active} />
        </AnimatedItem>
      )}

      <AnimatedItem index={2} style={{ marginTop: 24 }}><QuickActions /></AnimatedItem>

      {urgent && (
        <AnimatedItem index={3} style={{ marginTop: 24 }}>
          <ReminderBanner reminder={urgent} />
        </AnimatedItem>
      )}

      <View style={{ marginTop: 28 }}>
        <SectionHeader title="Kendaraan Saya" action="Lihat semua" onAction={() => router.push('/vehicles')} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }} style={{ marginHorizontal: -20 }}>
          <View style={{ width: 8 }} />
          {(vehicles.data ?? []).map((v) => <VehicleCard key={v.id} vehicle={v} compact />)}
          <View style={{ width: 8 }} />
        </ScrollView>
      </View>

      <View style={{ marginTop: 28 }}>
        <SectionHeader title="Layanan MotoCare" action="Semua" onAction={() => router.push('/(tabs)/services')} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }} style={{ marginHorizontal: -20 }}>
          <View style={{ width: 8 }} />
          {(services.data ?? []).slice(0, 6).map((s) => <ServiceCard key={s.id} service={s} compact />)}
          <View style={{ width: 8 }} />
        </ScrollView>
      </View>

      <View style={{ marginTop: 20, gap: 12 }}>
        <SectionHeader title="Cabang MotoCare" action="Semua" onAction={() => router.push('/branches')} />
        {(branches.data ?? []).slice(0, 2).map((b) => <BranchCard key={b.id} branch={b} isDefault={user?.defaultBranchId === b.id} />)}
      </View>
    </ScreenContainer>
  );
}
