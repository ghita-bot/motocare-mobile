import { ScrollView, View } from 'react-native';
import { colors } from '@/constants/theme';
import { addDays, dayNumber, dayShort, monthShort, toISODate } from '@/utils/format';
import AppText from '@/components/ui/AppText';
import PressableScale from '@/components/ui/PressableScale';

type Props = { value: string | null; onChange: (iso: string) => void; days?: number };

/** Strip tanggal horizontal (hari ini + N hari ke depan). Hari Minggu ditandai libur. */
export default function DatePicker({ value, onChange, days = 14 }: Props) {
  const list = Array.from({ length: days }, (_, i) => toISODate(addDays(i)));
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingVertical: 4 }}>
      {list.map((iso) => {
        const active = value === iso;
        const sunday = new Date(iso).getDay() === 0;
        return (
          <PressableScale
            key={iso}
            disabled={sunday}
            onPress={() => onChange(iso)}
            style={{
              width: 62, paddingVertical: 12, borderRadius: 18, alignItems: 'center', gap: 2,
              backgroundColor: active ? colors.primary : colors.surfaceAlt, borderWidth: 1,
              borderColor: active ? colors.primary : colors.border, opacity: sunday ? 0.35 : 1,
            }}
          >
            <AppText variant="caption" color={active ? '#16110E' : colors.textMuted}>{dayShort(iso)}</AppText>
            <AppText variant="h2" color={active ? '#16110E' : colors.text}>{dayNumber(iso)}</AppText>
            <AppText variant="tiny" color={active ? '#16110E' : colors.textDim}>{monthShort(iso)}</AppText>
          </PressableScale>
        );
      })}
    </ScrollView>
  );
}
