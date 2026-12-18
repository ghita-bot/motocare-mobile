import { router } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { useFetch } from '@/hooks/useFetch';
import { bookingService } from '@/services/bookingService';
import { vehicleService } from '@/services/vehicleService';
import { catalogService } from '@/services/catalogService';
import { branchService } from '@/services/branchService';
import { notificationService, reminderService } from '@/services/miscService';
import ScreenContainer from '@/components/ui/ScreenContainer';
import HomeSection from '@/components/home/HomeSection';
import Card from '@/components/ui/Card';
import AppText from '@/components/ui/AppText';
import Button from '@/components/ui/Button';
import { colors } from '@/constants/theme';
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

  const queries = [bookings, vehicles, services, branches, notifs, reminders];
  const refreshAll = () => { void Promise.all(queries.map(q => q.refetch())); };
  const secondaryError = bookings.error || notifs.error || reminders.error;

  return (
    <ScreenContainer tabbed aurora refreshing={queries.some(q => q.refreshing)} onRefresh={refreshAll}>
      <HomeHeader name={user?.name ?? 'Pengguna'} unread={unread} />

      <AnimatedItem index={0}><HeroCard /></AnimatedItem>

      {secondaryError && (
        <Card style={{ marginTop: 16, gap: 10 }}>
          <AppText variant="caption" color={colors.textMuted}>Sebagian informasi beranda belum berhasil dimuat. Bagian lain tetap bisa digunakan.</AppText>
          <Button title="Coba lagi" variant="secondary" size="sm" onPress={() => { void Promise.all([bookings, notifs, reminders].map(q => q.refetch())); }} />
        </Card>
      )}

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

      <HomeSection
        title="Kendaraan Saya" action="Lihat semua" onAction={() => router.push('/vehicles')}
        loading={vehicles.loading} refreshing={vehicles.refreshing} error={vehicles.error} hasData={!!vehicles.data?.length} onRetry={vehicles.refetch}
        icon="bicycle-outline" emptyTitle="Belum ada kendaraan" emptyDescription="Tambahkan motormu untuk mulai booking dan menyimpan riwayat servis."
        emptyAction="Tambah kendaraan" onEmptyAction={() => router.push('/vehicles/add')}
        horizontal cardWidth={250} cardHeight={154}
      >
        {(vehicles.data ?? []).slice(0, 4).map(v => <VehicleCard key={v.id} vehicle={v} compact />)}
      </HomeSection>

      <HomeSection
        title="Layanan MotoCare" action="Semua" onAction={() => router.push('/(tabs)/services')}
        loading={services.loading} refreshing={services.refreshing} error={services.error} hasData={!!services.data?.length} onRetry={services.refetch}
        icon="construct-outline" emptyTitle="Layanan belum tersedia" emptyDescription="Layanan aktif akan muncul di sini setelah tersedia."
        emptyAction="Muat ulang" onEmptyAction={services.refetch}
        horizontal cardWidth={164} cardHeight={204}
      >
        {(services.data ?? []).slice(0, 6).map(s => <ServiceCard key={s.id} service={s} compact />)}
      </HomeSection>

      <HomeSection
        title="Cabang MotoCare" action="Semua" onAction={() => router.push('/branches')}
        loading={branches.loading} refreshing={branches.refreshing} error={branches.error} hasData={!!branches.data?.length} onRetry={branches.refetch}
        icon="storefront-outline" emptyTitle="Cabang belum tersedia" emptyDescription="Cabang aktif akan ditampilkan beserta alamat dan jam operasionalnya."
        emptyAction="Muat ulang" onEmptyAction={branches.refetch}
        cardHeight={132}
      >
        {(branches.data ?? []).slice(0, 3).map(b => <BranchCard key={b.id} branch={b} isDefault={user?.defaultBranchId === b.id} />)}
      </HomeSection>
    </ScreenContainer>
  );
}
