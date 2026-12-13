import { View } from 'react-native';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import type { Invoice } from '@/types';
import { formatDate, formatRupiah } from '@/utils/format';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';

export default function InvoiceCard({ invoice: i }: { invoice: Invoice }) {
  const paid = i.status === 'PAID';
  return (
    <Card onPress={() => router.push(`/invoice/${i.id}`)} style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText variant="label" color={colors.textMuted}>{i.invoiceNumber}</AppText>
        <View style={{ backgroundColor: paid ? 'rgba(95,179,124,0.16)' : 'rgba(217,178,74,0.16)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 }}>
          <AppText variant="label" color={paid ? colors.success : colors.accent}>{paid ? 'Lunas' : 'Belum Dibayar'}</AppText>
        </View>
      </View>
      <View>
        <AppText variant="h3" numberOfLines={1}>{i.vehicleLabel}</AppText>
        <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>{i.branchName.replace('MotoCare ', '')} • {formatDate(i.issuedAt)}</AppText>
      </View>
      <AppText variant="h2" color={colors.primary}>{formatRupiah(i.total)}</AppText>
    </Card>
  );
}
