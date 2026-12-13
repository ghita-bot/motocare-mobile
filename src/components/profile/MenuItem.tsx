import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, IconName } from '@/constants/theme';
import AppText from '@/components/ui/AppText';
import PressableScale from '@/components/ui/PressableScale';

type Props = { icon: IconName; label: string; onPress: () => void; badge?: string; danger?: boolean; last?: boolean };

export default function MenuItem({ icon, label, onPress, badge, danger, last }: Props) {
  const c = danger ? colors.danger : colors.text;
  return (
    <PressableScale onPress={onPress} scaleTo={0.985} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.border }}>
      <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: danger ? 'rgba(217,106,99,0.14)' : colors.surfaceHigh, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={18} color={danger ? colors.danger : colors.text} />
      </View>
      <AppText variant="bodyMd" color={c} style={{ flex: 1 }}>{label}</AppText>
      {badge && (
        <View style={{ backgroundColor: colors.primary, minWidth: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 }}>
          <AppText variant="tiny" color="#16110E">{badge}</AppText>
        </View>
      )}
      {!danger && <Ionicons name="chevron-forward" size={18} color={colors.textDim} />}
    </PressableScale>
  );
}
