import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import Avatar from '@/components/ui/Avatar';
import AppText from '@/components/ui/AppText';
import PressableScale from '@/components/ui/PressableScale';
import BlurText from '@/components/reactbits/BlurText';

type Props = { name: string; unread: number };

export default function HomeHeader({ name, unread }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 12, paddingBottom: 18 }}>
      <PressableScale onPress={() => router.push('/(tabs)/profile')}>
        <Avatar name={name} size={46} />
      </PressableScale>
      <View style={{ flex: 1 }}>
        <AppText variant="caption" color={colors.textMuted}>Selamat datang</AppText>
        <BlurText text={name} style={{ fontSize: 18 }} />
      </View>
      <PressableScale
        onPress={() => router.push('/notifications')}
        style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.glassBorder, alignItems: 'center', justifyContent: 'center' }}
      >
        <Ionicons name="notifications-outline" size={20} color={colors.text} />
        {unread > 0 && (
          <View style={{ position: 'absolute', top: -2, right: -2, minWidth: 18, height: 18, borderRadius: 9, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.bg }}>
            <AppText variant="tiny" color="#16110E">{unread}</AppText>
          </View>
        )}
      </PressableScale>
    </View>
  );
}
