import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';
import { initials } from '@/utils/format';
import AppText from './AppText';

export default function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceHigh, borderWidth: StyleSheet.hairlineWidth * 1.5, borderColor: colors.glassBorder }}>
      <AppText variant="h3" color={colors.text} style={{ fontSize: size * 0.34 }}>{initials(name)}</AppText>
    </View>
  );
}
