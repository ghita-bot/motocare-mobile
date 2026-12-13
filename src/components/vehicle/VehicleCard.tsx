import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import type { Vehicle } from '@/types';
import { formatKm } from '@/utils/format';
import AppText from '@/components/ui/AppText';
import Glass from '@/components/ui/Glass';
import PressableScale from '@/components/ui/PressableScale';

type Props = { vehicle: Vehicle; compact?: boolean; selected?: boolean; onPress?: () => void };

export default function VehicleCard({ vehicle: v, compact, selected, onPress }: Props) {
  return (
    <PressableScale onPress={onPress ?? (() => router.push(`/vehicles/${v.id}`))} scaleTo={0.98} style={{ width: compact ? 250 : undefined }}>
      <Glass style={[{ padding: 16, gap: 14 }, selected && { borderColor: colors.primary, borderWidth: 1.5 }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: colors.surfaceHigh, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="bicycle-outline" size={26} color={colors.text} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="caption" color={colors.textMuted}>{v.brand}</AppText>
            <AppText variant="h3" numberOfLines={1}>{v.model}</AppText>
          </View>
          {selected && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ backgroundColor: colors.text, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 7 }}>
            <AppText variant="label" color={colors.bg} style={{ letterSpacing: 1 }}>{v.licensePlate}</AppText>
          </View>
          <AppText variant="caption" color={colors.textMuted}>{v.year} • {v.color} • {formatKm(v.mileage)}</AppText>
        </View>
      </Glass>
    </PressableScale>
  );
}
