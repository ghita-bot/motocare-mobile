import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, IconName } from '@/constants/theme';
import type { AppNotification } from '@/types';
import { timeAgo } from '@/utils/format';
import AppText from '@/components/ui/AppText';

const ICON: Record<AppNotification['type'], { icon: IconName; color: string }> = {
  BOOKING: { icon: 'calendar', color: colors.info },
  PAYMENT: { icon: 'card', color: colors.success },
  REMINDER: { icon: 'alarm', color: colors.warning },
  PROMO: { icon: 'pricetag', color: colors.primary },
};

export default function NotificationItem({ item: n }: { item: AppNotification }) {
  const m = ICON[n.type];
  return (
    <View style={{ flexDirection: 'row', gap: 12, padding: 14, borderRadius: 18, backgroundColor: n.read ? colors.surfaceAlt : colors.surfaceHigh, borderWidth: 1, borderColor: colors.glassBorder }}>
      <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: m.color + '22', alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={m.icon} size={20} color={m.color} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <AppText variant="h3" style={{ flex: 1 }} numberOfLines={1}>{n.title}</AppText>
          {!n.read && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary }} />}
        </View>
        <AppText variant="body" color={colors.textMuted}>{n.body}</AppText>
        <AppText variant="caption" color={colors.textDim}>{timeAgo(n.createdAt)}</AppText>
      </View>
    </View>
  );
}
