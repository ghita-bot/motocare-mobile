import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, type Href } from 'expo-router';
import { colors, IconName } from '@/constants/theme';
import AppText from '@/components/ui/AppText';
import PressableScale from '@/components/ui/PressableScale';

const ITEMS: { label: string; icon: IconName; href: Href }[] = [
  { label: 'Kendaraan', icon: 'bicycle-outline', href: '/vehicles' },
  { label: 'Cabang', icon: 'storefront-outline', href: '/branches' },
  { label: 'Invoice', icon: 'receipt-outline', href: '/invoice' },
  { label: 'Pengingat', icon: 'alarm-outline', href: '/reminders' },
];

export default function QuickActions() {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {ITEMS.map((it) => (
        <PressableScale key={it.label} onPress={() => router.push(it.href)} style={{ alignItems: 'center', gap: 8, width: 76 }}>
          <View style={{ width: 62, height: 62, borderRadius: 20, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.glassBorder, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name={it.icon} size={24} color={colors.text} />
          </View>
          <AppText variant="label" color={colors.textMuted}>{it.label}</AppText>
        </PressableScale>
      ))}
    </View>
  );
}
