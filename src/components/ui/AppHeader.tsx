import { View } from 'react-native';
import { ReactNode } from 'react';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/theme';
import AppText from './AppText';
import PressableScale from './PressableScale';

type Props = { title: string; subtitle?: string; right?: ReactNode; showBack?: boolean };

export default function AppHeader({ title, subtitle, right, showBack = true }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 12 }}>
      {showBack && (
        <PressableScale
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.glassBorder, alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name="chevron-back" size={20} color={colors.text} />
        </PressableScale>
      )}
      <View style={{ flex: 1 }}>
        <AppText variant="h2" numberOfLines={1}>{title}</AppText>
        {subtitle && <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>{subtitle}</AppText>}
      </View>
      {right}
    </View>
  );
}
