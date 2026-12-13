import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, IconName } from '@/constants/theme';
import AppText from './AppText';

type Props = { icon: IconName; label: string; value: string; valueColor?: string };

export default function InfoRow({ icon, label, value, valueColor }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 }}>
      <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: colors.surfaceHigh, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={17} color={colors.text} />
      </View>
      <View style={{ flex: 1 }}>
        <AppText variant="caption" color={colors.textDim}>{label}</AppText>
        <AppText variant="bodyMd" color={valueColor}>{value}</AppText>
      </View>
    </View>
  );
}
