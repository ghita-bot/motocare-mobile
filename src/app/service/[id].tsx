import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Glass from '@/components/ui/Glass';
import { colors, IconName } from '@/constants/theme';
import { catalogService } from '@/services/catalogService';
import { useBookingDraft } from '@/store/bookingDraftStore';
import { useFetch } from '@/hooks/useFetch';
import { formatDuration, formatRupiah } from '@/utils/format';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import LoadingView from '@/components/ui/LoadingView';
import SectionHeader from '@/components/ui/SectionHeader';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: s, loading, error, reload } = useFetch(() => catalogService.get(id), [id]);
  const setServices = useBookingDraft((st) => st.setServices);

  return (
    <ScreenContainer error={error} onRetry={reload}
      header={<AppHeader title="Detail Layanan" />}
      footer={s && <Button title="Booking Layanan Ini" icon="calendar" onPress={() => { setServices([s.id]); router.push('/booking/new'); }} />}
    >
      {loading || !s ? <LoadingView /> : (
        <>
          <AnimatedItem>
            <Glass radius={26} intensity={36} style={{ padding: 22, gap: 14 }}>
              <View style={{ width: 64, height: 64, borderRadius: 20, backgroundColor: colors.surfaceHigh, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={s.icon as IconName} size={30} color={colors.text} />
              </View>
              <View>
                <AppText variant="caption" color={colors.textMuted}>{s.category}</AppText>
                <AppText variant="h1">{s.name}</AppText>
              </View>
              <AppText variant="body" color={colors.textMuted}>{s.description}</AppText>
            </Glass>
          </AnimatedItem>

          <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
            <Card style={{ flex: 1, gap: 4 }}>
              <Ionicons name="pricetag-outline" size={18} color={colors.primary} />
              <AppText variant="caption" color={colors.textDim}>Estimasi Harga</AppText>
              <AppText variant="h3" color={colors.primary}>{formatRupiah(s.price)}</AppText>
            </Card>
            <Card style={{ flex: 1, gap: 4 }}>
              <Ionicons name="timer-outline" size={18} color={colors.primary} />
              <AppText variant="caption" color={colors.textDim}>Estimasi Durasi</AppText>
              <AppText variant="h3" color={colors.primary}>{formatDuration(s.durationMinutes)}</AppText>
            </Card>
          </View>

          <View style={{ marginTop: 24 }}>
            <SectionHeader title="Yang Termasuk" />
            <Card style={{ gap: 12 }}>
              {s.includes.map((x) => (
                <View key={x} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                  <AppText variant="body" style={{ flex: 1 }}>{x}</AppText>
                </View>
              ))}
            </Card>
            <AppText variant="caption" color={colors.textDim} style={{ marginTop: 10 }}>
              *Harga belum termasuk sparepart. Biaya akhir ditentukan setelah pemeriksaan mekanik.
            </AppText>
          </View>
        </>
      )}
    </ScreenContainer>
  );
}
