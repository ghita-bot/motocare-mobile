import { View } from 'react-native';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import AppText from '@/components/ui/AppText';
import Button from '@/components/ui/Button';
import Glass from '@/components/ui/Glass';
import BrandLogo from '@/components/ui/BrandLogo';
import DotGrid from '@/components/reactbits/DotGrid';

export default function HeroCard() {
  return (
    <Glass radius={26} intensity={34}>
      <View style={{ position: 'absolute', right: -10, top: -10, opacity: 0.5 }} pointerEvents="none">
        <DotGrid width={160} height={140} gap={16} dot={1.3} color="rgba(255,255,255,0.35)" />
      </View>
      <View style={{ padding: 22, gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <BrandLogo size={36} />
          <AppText variant="label" color={colors.textMuted} style={{ letterSpacing: 1.2 }}>MOTOCARE • SERVIS MOTOR</AppText>
        </View>
        <AppText variant="h1" style={{ fontSize: 28, lineHeight: 34 }}>Jadwalkan servis{'\n'}di cabang mana pun.</AppText>
        <AppText variant="body" color={colors.textMuted} style={{ marginBottom: 14, marginTop: 4 }}>
          Pantau progres pengerjaan dan simpan riwayat servis motor Anda dalam satu akun.
        </AppText>
        <Button title="Booking Servis" icon="calendar-outline" onPress={() => router.push('/booking/new')} />
      </View>
    </Glass>
  );
}
