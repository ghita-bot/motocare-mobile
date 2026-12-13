import { View } from 'react-native';
import { colors, radius } from '@/constants/theme';
import type { TimeSlot } from '@/types';
import AppText from '@/components/ui/AppText';
import PressableScale from '@/components/ui/PressableScale';

type Props = { slots: TimeSlot[]; value: string | null; onChange: (t: string) => void };

export default function SlotPicker({ slots, value, onChange }: Props) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {slots.map((s) => {
        const active = value === s.time;
        const left = s.capacity - s.booked;
        return (
          <PressableScale
            key={s.time}
            disabled={!s.available}
            onPress={() => onChange(s.time)}
            style={{
              width: '31%', paddingVertical: 12, borderRadius: radius.md, alignItems: 'center',
              backgroundColor: active ? colors.primary : colors.surfaceAlt, borderWidth: 1,
              borderColor: active ? colors.primary : colors.border, opacity: s.available ? 1 : 0.4,
            }}
          >
            <AppText variant="h3" color={active ? '#16110E' : colors.text} style={!s.available ? { textDecorationLine: 'line-through' } : undefined}>{s.time}</AppText>
            <AppText variant="tiny" color={active ? '#16110E' : left === 1 ? colors.warning : colors.textDim}>
              {s.available ? (left === 1 ? 'Sisa 1 slot' : `${left} slot`) : 'Penuh'}
            </AppText>
          </PressableScale>
        );
      })}
    </View>
  );
}
