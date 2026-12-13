import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors, IconName } from '@/constants/theme';
import type { Service } from '@/types';
import { formatDuration, formatRupiah } from '@/utils/format';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';

type Props = {
  service: Service;
  compact?: boolean;
  selected?: boolean;
  onPress?: () => void;
};

export default function ServiceCard({ service: s, compact, selected, onPress }: Props) {
  const handle = onPress ?? (() => router.push(`/service/${s.id}`));

  if (compact) {
    return (
      <Card onPress={handle} style={{ width: 164, gap: 10 }}>
        <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name={s.icon as IconName} size={22} color={colors.primary} />
        </View>
        <AppText variant="h3" numberOfLines={2} style={{ minHeight: 44 }}>{s.name}</AppText>
        <View>
          <AppText variant="caption" color={colors.textDim}>Mulai dari</AppText>
          <AppText variant="h3" color={colors.primary}>{formatRupiah(s.price)}</AppText>
        </View>
      </Card>
    );
  }

  return (
    <Card onPress={handle} style={[{ flexDirection: 'row', alignItems: 'center', gap: 14 }, selected && { borderColor: colors.primary, borderWidth: 2 }]}>
      <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={s.icon as IconName} size={25} color={colors.primary} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <AppText variant="h3" numberOfLines={1} style={{ flexShrink: 1 }}>{s.name}</AppText>
          {s.popular && (
            <View style={{ backgroundColor: 'rgba(255,176,32,0.15)', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 6 }}>
              <AppText variant="tiny" color={colors.accent}>Populer</AppText>
            </View>
          )}
        </View>
        <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>{s.category} • {formatDuration(s.durationMinutes)}</AppText>
        <AppText variant="bodyMd" color={colors.primary}>{formatRupiah(s.price)}</AppText>
      </View>
      {selected !== undefined && (
        <Ionicons name={selected ? 'checkbox' : 'square-outline'} size={26} color={selected ? colors.primary : colors.textDim} />
      )}
    </Card>
  );
}
