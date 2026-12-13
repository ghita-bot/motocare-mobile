import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, IconName } from '@/constants/theme';
import AppText from './AppText';
import Button from './Button';

type Props = { icon?: IconName; title: string; subtitle?: string; actionLabel?: string; onAction?: () => void };

export default function EmptyState({ icon = 'file-tray-outline', title, subtitle, actionLabel, onAction }: Props) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 48, paddingHorizontal: 24, gap: 8 }}>
      <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
        <Ionicons name={icon} size={30} color={colors.textDim} />
      </View>
      <AppText variant="h3" align="center">{title}</AppText>
      {subtitle && <AppText variant="body" color={colors.textMuted} align="center">{subtitle}</AppText>}
      {actionLabel && <Button title={actionLabel} onPress={onAction} size="sm" variant="secondary" style={{ marginTop: 12 }} />}
    </View>
  );
}
