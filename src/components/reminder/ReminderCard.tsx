import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import type { MaintenanceReminder } from '@/types';
import { formatDate, formatKm } from '@/utils/format';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ReminderCard({ reminder: r }: { reminder: MaintenanceReminder }) {
  const overdue = r.status === 'OVERDUE';
  const c = overdue ? colors.danger : colors.warning;
  return (
    <Card style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
        <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: c + '22', alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name={overdue ? 'warning' : 'alarm'} size={22} color={c} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="h3">{r.title}</AppText>
          <AppText variant="caption" color={colors.textMuted}>{r.vehicleLabel}</AppText>
        </View>
        <View style={{ backgroundColor: c + '22', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 }}>
          <AppText variant="tiny" color={c}>{overdue ? 'Terlambat' : 'Segera'}</AppText>
        </View>
      </View>
      <AppText variant="caption" color={colors.textMuted}>
        Jatuh tempo {formatDate(r.dueDate)}{r.dueMileage ? ` • ${formatKm(r.dueMileage)}` : ''}
      </AppText>
      <Button title="Booking Sekarang" size="sm" variant="secondary" icon="calendar-outline" onPress={() => router.push('/booking/new')} />
    </Card>
  );
}
