import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import type { MaintenanceReminder } from '@/types';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';

export default function ReminderBanner({ reminder: r }: { reminder: MaintenanceReminder }) {
  const overdue = r.status === 'OVERDUE';
  const c = overdue ? colors.danger : colors.accent;
  return (
    <Card onPress={() => router.push('/reminders')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
      <View style={{ width: 4, alignSelf: 'stretch', borderRadius: 2, backgroundColor: c }} />
      <View style={{ flex: 1 }}>
        <AppText variant="h3">{r.title}</AppText>
        <AppText variant="caption" color={colors.textMuted}>{r.vehicleLabel} • {overdue ? 'sudah melewati jadwal' : 'segera jatuh tempo'}</AppText>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textDim} />
    </Card>
  );
}
