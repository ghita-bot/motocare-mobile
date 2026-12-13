import { useEffect } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { BOOKING_FLOW, colors, statusMeta } from '@/constants/theme';
import type { Booking } from '@/types';
import { formatDateTime } from '@/utils/format';
import AppText from '@/components/ui/AppText';

function Pulse() {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withRepeat(withTiming(1, { duration: 1400, easing: Easing.out(Easing.quad) }), -1, false);
  }, [p]);
  const s = useAnimatedStyle(() => ({ opacity: 0.5 * (1 - p.value), transform: [{ scale: 1 + p.value * 0.9 }] }));
  return <Animated.View style={[{ position: 'absolute', width: 32, height: 32, borderRadius: 16, backgroundColor: colors.primary }, s]} />;
}

/** Timeline vertikal mengikuti booking state machine (PRD bagian 10). */
export default function StatusTimeline({ booking }: { booking: Booking }) {
  const cancelled = booking.status === 'CANCELLED';
  const currentIdx = cancelled ? -1 : BOOKING_FLOW.indexOf(booking.status);
  const at = (s: string) => booking.statusHistory.find((h) => h.status === s)?.at;

  if (cancelled) {
    const h = booking.statusHistory;
    return (
      <View style={{ gap: 0 }}>
        {h.map((x, i) => {
          const m = statusMeta[x.status];
          return (
            <View key={i} style={{ flexDirection: 'row', gap: 14 }}>
              <View style={{ alignItems: 'center' }}>
                <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: m.bg, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name={m.icon} size={16} color={m.color} />
                </View>
                {i < h.length - 1 && <View style={{ width: 2, flex: 1, minHeight: 24, backgroundColor: colors.border }} />}
              </View>
              <View style={{ flex: 1, paddingBottom: 18 }}>
                <AppText variant="h3">{m.label}</AppText>
                <AppText variant="caption" color={colors.textMuted}>{formatDateTime(x.at)}{x.note ? ` • ${x.note}` : ''}</AppText>
              </View>
            </View>
          );
        })}
      </View>
    );
  }

  return (
    <View>
      {BOOKING_FLOW.map((s, i) => {
        const done = i < currentIdx || (i === currentIdx && s === 'COMPLETED');
        const active = i === currentIdx && s !== 'COMPLETED';
        const m = statusMeta[s];
        const time = at(s);
        return (
          <View key={s} style={{ flexDirection: 'row', gap: 14 }}>
            <View style={{ alignItems: 'center' }}>
              <View style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}>
                {active && <Pulse />}
                <View
                  style={{
                    width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
                    backgroundColor: done ? colors.success : active ? colors.primary : colors.surfaceAlt,
                    borderWidth: done || active ? 0 : 1, borderColor: colors.border,
                  }}
                >
                  <Ionicons name={done ? 'checkmark' : m.icon} size={16} color={done || active ? '#16110E' : colors.textDim} />
                </View>
              </View>
              {i < BOOKING_FLOW.length - 1 && <View style={{ width: 2, flex: 1, minHeight: 26, backgroundColor: i < currentIdx ? colors.success : colors.border }} />}
            </View>
            <View style={{ flex: 1, paddingBottom: 18 }}>
              <AppText variant="h3" color={done || active ? colors.text : colors.textDim}>{m.label}</AppText>
              <AppText variant="caption" color={active ? colors.primary : colors.textDim}>
                {time ? formatDateTime(time) : active ? m.desc : '—'}
              </AppText>
            </View>
          </View>
        );
      })}
    </View>
  );
}
