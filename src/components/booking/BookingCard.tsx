import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import type { Booking } from '@/types';
import { bookingTotal } from '@/services/bookingService';
import { formatDate, formatRupiah } from '@/utils/format';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import StatusBadge from '@/components/ui/StatusBadge';

export default function BookingCard({ booking: b }: { booking: Booking }) {
  return (
    <Card onPress={() => router.push(`/booking/${b.id}`)} style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText variant="label" color={colors.textMuted}>{b.bookingCode}</AppText>
        <StatusBadge status={b.status} />
      </View>
      <View>
        <AppText variant="h3">{b.vehicle.brand} {b.vehicle.model}</AppText>
        <AppText variant="caption" color={colors.textMuted}>{b.vehicle.licensePlate}</AppText>
      </View>
      <View style={{ height: 1, backgroundColor: colors.border }} />
      <View style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="storefront-outline" size={14} color={colors.textDim} />
          <AppText variant="caption" color={colors.textMuted} numberOfLines={1} style={{ flex: 1 }}>{b.branch.name.replace('MotoCare ', '')}</AppText>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="calendar-outline" size={14} color={colors.textDim} />
          <AppText variant="caption" color={colors.textMuted}>{formatDate(b.bookingDate)} • {b.bookingTime}</AppText>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="construct-outline" size={14} color={colors.textDim} />
          <AppText variant="caption" color={colors.textMuted} numberOfLines={1} style={{ flex: 1 }}>{b.services.map((s) => s.name).join(', ')}</AppText>
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText variant="caption" color={colors.textDim}>Estimasi total</AppText>
        <AppText variant="h3" color={colors.primary}>{formatRupiah(bookingTotal(b))}</AppText>
      </View>
    </Card>
  );
}
