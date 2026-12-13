import { View } from 'react-native';
import { colors } from '@/constants/theme';
import { formatDateLong, formatDuration, formatRupiah } from '@/utils/format';
import type { Branch, Service, Vehicle } from '@/types';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';

type Props = { vehicle?: Vehicle; branch?: Branch; services: Service[]; date: string | null; time: string | null };

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 16 }}>
      <AppText variant="body" color={colors.textMuted}>{label}</AppText>
      <AppText variant="bodyMd" align="right" style={{ flex: 1 }}>{value}</AppText>
    </View>
  );
}

export default function BookingSummary({ vehicle, branch, services, date, time }: Props) {
  const total = services.reduce((a, s) => a + s.price, 0);
  const dur = services.reduce((a, s) => a + s.durationMinutes, 0);
  return (
    <Card style={{ gap: 12 }}>
      <Row label="Kendaraan" value={vehicle ? `${vehicle.brand} ${vehicle.model} (${vehicle.licensePlate})` : '-'} />
      <Row label="Cabang" value={branch?.name.replace('MotoCare ', '') ?? '-'} />
      <Row label="Jadwal" value={date && time ? `${formatDateLong(date)}, ${time}` : '-'} />
      <View style={{ height: 1, backgroundColor: colors.border }} />
      {services.map((s) => (
        <View key={s.id} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <AppText variant="body" style={{ flex: 1 }}>{s.name}</AppText>
          <AppText variant="bodyMd">{formatRupiah(s.price)}</AppText>
        </View>
      ))}
      <View style={{ height: 1, backgroundColor: colors.border }} />
      <Row label="Estimasi durasi" value={formatDuration(dur)} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText variant="h3">Estimasi Total</AppText>
        <AppText variant="h2" color={colors.primary}>{formatRupiah(total)}</AppText>
      </View>
      <AppText variant="caption" color={colors.textDim}>*Harga final dapat berubah sesuai hasil pemeriksaan & sparepart yang digunakan.</AppText>
    </Card>
  );
}
