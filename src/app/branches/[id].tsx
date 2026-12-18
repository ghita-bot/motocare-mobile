import { Alert, Linking, StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/theme';
import { branchService } from '@/services/branchService';
import { authService } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';
import { useBookingDraft } from '@/store/bookingDraftStore';
import { useFetch } from '@/hooks/useFetch';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import InfoRow from '@/components/ui/InfoRow';
import SectionHeader from '@/components/ui/SectionHeader';
import LoadingView from '@/components/ui/LoadingView';
import DotGrid from '@/components/reactbits/DotGrid';
import AnimatedItem from '@/components/reactbits/AnimatedItem';
import ServiceCard from '@/components/service/ServiceCard';

export default function BranchDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user, updateUser } = useAuthStore();
  const setBranch = useBookingDraft((s) => s.setBranch);
  const branch = useFetch(() => branchService.get(id), [id]);
  const svc = useFetch(() => branchService.services(id), [id]);
  const b = branch.data;
  const isDefault = user?.defaultBranchId === id;

  const makeDefault = async () => {
    try {
      const u = await authService.updateProfile({ defaultBranchId: id });
      updateUser(u);
      Alert.alert('Berhasil', 'Cabang ini dijadikan cabang utama.');
    } catch (e) { Alert.alert('Gagal', e instanceof Error ? e.message : 'Coba lagi'); }
  };

  return (
    <ScreenContainer error={branch.error || svc.error} onRetry={() => { branch.refetch(); svc.refetch(); }}
      header={<AppHeader title="Detail Cabang" />}
      footer={b && <Button title="Booking di Cabang Ini" icon="calendar" onPress={() => { setBranch(b.id); router.push('/booking/new'); }} />}
    >
      {!b ? <LoadingView /> : (
        <>
          <AnimatedItem>
            <DotGrid width={350} height={150} style={{ borderRadius: 22, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.glassBorder, width: '100%' }}>
              <View style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}>
                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="location" size={24} color="#16110E" />
                </View>
                <AppText variant="caption" color={colors.textMuted} style={{ marginTop: 8 }}>{b.latitude.toFixed(4)}, {b.longitude.toFixed(4)}</AppText>
              </View>
            </DotGrid>
          </AnimatedItem>

          <View style={{ marginTop: 18, gap: 4 }}>
            <AppText variant="h1">{b.name.replace('MotoCare ', '')}</AppText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="star" size={14} color={colors.accent} />
              <AppText variant="bodyMd">{b.rating.toFixed(1)}</AppText>
              <AppText variant="caption" color={colors.textDim}>({b.reviewCount} ulasan)</AppText>
            </View>
          </View>

          <Card style={{ marginTop: 16, paddingVertical: 8 }}>
            <InfoRow icon="location-outline" label="Alamat" value={b.address} />
            <InfoRow icon="time-outline" label="Jam Operasional" value={`${b.openDays}, ${b.openHours}`} />
            <InfoRow icon="call-outline" label="Telepon" value={b.phone} />
          </Card>

          <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
            <Button title="Telepon" icon="call" variant="secondary" size="sm" style={{ flex: 1 }} onPress={() => Linking.openURL(`tel:${b.phone}`)} />
            <Button title="Rute" icon="navigate" variant="secondary" size="sm" style={{ flex: 1 }} onPress={() => Linking.openURL(`https://maps.google.com/?q=${b.latitude},${b.longitude}`)} />
            <Button title={isDefault ? 'Utama ✓' : 'Jadikan Utama'} icon="star" variant="secondary" size="sm" style={{ flex: 1.3 }} disabled={isDefault} onPress={makeDefault} />
          </View>

          <View style={{ marginTop: 22, gap: 8 }}>
            <SectionHeader title="Fasilitas" />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {b.facilities.map((f) => (
                <View key={f} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.surfaceAlt, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: colors.border }}>
                  <Ionicons name="checkmark-circle" size={14} color={colors.success} />
                  <AppText variant="caption">{f}</AppText>
                </View>
              ))}
            </View>
          </View>

          <View style={{ marginTop: 22, gap: 10 }}>
            <SectionHeader title="Layanan Tersedia" />
            {svc.data?.map((s, i) => <AnimatedItem key={s.id} index={i}><ServiceCard service={s} /></AnimatedItem>)}
          </View>
        </>
      )}
    </ScreenContainer>
  );
}
