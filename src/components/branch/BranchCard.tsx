import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import type { Branch } from '@/types';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';

type Props = { branch: Branch; selected?: boolean; isDefault?: boolean; onPress?: () => void };

export default function BranchCard({ branch: b, selected, isDefault, onPress }: Props) {
  return (
    <Card onPress={onPress ?? (() => router.push(`/branches/${b.id}`))} style={[{ gap: 10 }, selected && { borderColor: colors.primary, borderWidth: 2 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="storefront" size={22} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="h3" numberOfLines={1}>{b.name.replace('MotoCare ', '')}</AppText>
          <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>{b.address}</AppText>
        </View>
        {selected ? <Ionicons name="checkmark-circle" size={24} color={colors.primary} /> : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="star" size={13} color={colors.accent} />
          <AppText variant="label">{b.rating.toFixed(1)}</AppText>
          <AppText variant="caption" color={colors.textDim}>({b.reviewCount})</AppText>
        </View>
        {b.distanceKm !== undefined && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="navigate-outline" size={13} color={colors.textMuted} />
            <AppText variant="caption" color={colors.textMuted}>{b.distanceKm} km</AppText>
          </View>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="time-outline" size={13} color={colors.textMuted} />
          <AppText variant="caption" color={colors.textMuted}>{b.openHours}</AppText>
        </View>
        {isDefault && (
          <View style={{ backgroundColor: colors.primarySoft, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 }}>
            <AppText variant="tiny" color={colors.primary}>Cabang Utama</AppText>
          </View>
        )}
      </View>
    </Card>
  );
}
