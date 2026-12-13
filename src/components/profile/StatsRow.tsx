import { View } from 'react-native';
import Glass from '@/components/ui/Glass';
import { colors } from '@/constants/theme';
import { formatNumber } from '@/utils/format';
import AppText from '@/components/ui/AppText';
import CountUp from '@/components/reactbits/CountUp';

type Stat = { label: string; value: number; suffix?: string; prefix?: string; compact?: boolean };

export default function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <Glass style={{ flexDirection: 'row', paddingVertical: 16 }}>
      {stats.map((s, i) => (
        <View key={s.label} style={{ flex: 1, alignItems: 'center', gap: 2, borderLeftWidth: i ? 1 : 0, borderLeftColor: colors.glassBorder }}>
          <CountUp
            to={s.compact ? s.value / 1000 : s.value}
            prefix={s.prefix}
            suffix={s.compact ? 'rb' : s.suffix}
            format={(n) => formatNumber(n)}
            style={{ color: colors.text }}
          />
          <AppText variant="caption" color={colors.textMuted}>{s.label}</AppText>
        </View>
      ))}
    </Glass>
  );
}
