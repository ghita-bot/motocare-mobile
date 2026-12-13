import { StyleSheet } from 'react-native';
import { colors, radius } from '@/constants/theme';
import AppText from './AppText';
import PressableScale from './PressableScale';

type Props = { label: string; active?: boolean; onPress?: () => void };

export default function Chip({ label, active, onPress }: Props) {
  return (
    <PressableScale
      onPress={onPress}
      style={{
        paddingHorizontal: 14, height: 34, justifyContent: 'center', borderRadius: radius.full,
        backgroundColor: active ? colors.text : colors.surfaceAlt,
        borderWidth: StyleSheet.hairlineWidth * 1.5, borderColor: active ? colors.text : colors.glassBorder,
      }}
    >
      <AppText variant="label" color={active ? colors.bg : colors.textMuted}>{label}</AppText>
    </PressableScale>
  );
}
