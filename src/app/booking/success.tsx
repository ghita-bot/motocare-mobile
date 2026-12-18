import { useEffect } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring } from 'react-native-reanimated';
import { colors } from '@/constants/theme';
import { bookingService } from '@/services/bookingService';
import { useFetch } from '@/hooks/useFetch';
import { formatDateLong } from '@/utils/format';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import BlurText from '@/components/reactbits/BlurText';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

export default function BookingSuccessScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: b, error, reload } = useFetch(() => bookingService.get(id), [id]);
  const s = useSharedValue(0);
  useEffect(() => {
    s.value = withDelay(150, withSpring(1, { damping: 9 }));
  }, [s]);
  const pop = useAnimatedStyle(() => ({ transform: [{ scale: s.value }], opacity: s.value }));

  return (
    <ScreenContainer error={error} onRetry={reload}
      scroll={false}
      footer={
        <View style={{ gap: 10 }}>
          <Button title="Lihat Detail Booking" onPress={() => router.replace(`/booking/${id}`)} />
          <Button title="Kembali ke Beranda" variant="secondary" onPress={() => router.replace('/(tabs)')} />
        </View>
      }
    >
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18 }}>
        <Animated.View style={pop}>
          <View style={{ width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(95,179,124,0.16)', borderWidth: 1, borderColor: 'rgba(95,179,124,0.4)' }}>
            <Ionicons name="checkmark" size={52} color={colors.success} />
          </View>
        </Animated.View>
        <View style={{ alignItems: 'center' }}>
          <BlurText text="Booking Berhasil!" style={{ fontSize: 28, fontFamily: 'PlusJakartaSans_700Bold' }} />
        </View>
        <AppText variant="body" color={colors.textMuted} align="center">Menunggu konfirmasi dari admin cabang. Kami akan mengirim notifikasi segera.</AppText>
        {b && (
          <AnimatedItem index={3} style={{ alignSelf: 'stretch' }}>
            <Card style={{ gap: 6, alignItems: 'center' }}>
              <AppText variant="caption" color={colors.textDim}>Kode Booking</AppText>
              <AppText variant="h1" style={{ letterSpacing: 1 }}>{b.bookingCode}</AppText>
              <AppText variant="bodyMd">{b.branch.name.replace('MotoCare ', '')}</AppText>
              <AppText variant="caption" color={colors.textMuted}>{formatDateLong(b.bookingDate)} • {b.bookingTime}</AppText>
            </Card>
          </AnimatedItem>
        )}
      </View>
    </ScreenContainer>
  );
}
