import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/theme';
import type { ServiceRecord } from '@/types';
import { formatDate, formatKm, formatRupiah } from '@/utils/format';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';

export default function ServiceHistoryItem({ record: r }: { record: ServiceRecord }) {
  return (
    <Card style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <AppText variant="h3">{formatDate(r.completedAt)}</AppText>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
            <Ionicons name="location" size={12} color={colors.primary} />
            <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>{r.branchName}</AppText>
          </View>
        </View>
        <AppText variant="h3" color={colors.primary}>{formatRupiah(r.total)}</AppText>
      </View>
      <AppText variant="body" color={colors.textMuted}>{r.diagnosis}</AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {r.items.map((it, i) => (
          <View key={i} style={{ backgroundColor: it.type === 'SERVICE' ? colors.primarySoft : colors.surfaceHigh, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 }}>
            <AppText variant="tiny" color={it.type === 'SERVICE' ? colors.primary : colors.textMuted}>{it.name}</AppText>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 14 }}>
        <AppText variant="caption" color={colors.textDim}>Mekanik: {r.mechanicName}</AppText>
        <AppText variant="caption" color={colors.textDim}>Odometer: {formatKm(r.mileage)}</AppText>
      </View>
    </Card>
  );
}
