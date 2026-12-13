import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { statusMeta } from '@/constants/theme';
import type { BookingStatus } from '@/types';
import AppText from './AppText';

export default function StatusBadge({ status }: { status: BookingStatus }) {
  const m = statusMeta[status];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: m.bg, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, alignSelf: 'flex-start' }}>
      <Ionicons name={m.icon} size={12} color={m.color} />
      <AppText variant="label" color={m.color}>{m.label}</AppText>
    </View>
  );
}
