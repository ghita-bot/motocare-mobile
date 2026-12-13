import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { BOOKING_FLOW, colors, statusMeta } from '@/constants/theme';
import type { Booking } from '@/types';
import { formatDate } from '@/utils/format';
import AppText from '@/components/ui/AppText';
import StatusBadge from '@/components/ui/StatusBadge';
import SpotlightCard from '@/components/reactbits/SpotlightCard';

export default function ActiveBookingCard({ booking: b }: { booking: Booking }) {
  const idx = BOOKING_FLOW.indexOf(b.status);
  const m = statusMeta[b.status];
  return (
    <SpotlightCard onPress={() => router.push(`/booking/${b.id}`)} style={{ gap: 14 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText variant="label" color={colors.textMuted}>BOOKING AKTIF • {b.bookingCode}</AppText>
        <StatusBadge status={b.status} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: m.bg, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name={m.icon} size={24} color={m.color} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="h3">{b.vehicle.brand} {b.vehicle.model}</AppText>
          <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>{b.branch.name.replace('MotoCare ', '')} • {formatDate(b.bookingDate)} {b.bookingTime}</AppText>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textDim} />
      </View>
      <View style={{ flexDirection: 'row', gap: 4 }}>
        {BOOKING_FLOW.map((s, i) => (
          <View key={s} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: i <= idx ? m.color : colors.border }} />
        ))}
      </View>
      <AppText variant="caption" color={colors.textMuted}>{m.desc}</AppText>
    </SpotlightCard>
  );
}
