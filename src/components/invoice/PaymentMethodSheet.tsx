import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, IconName } from '@/constants/theme';
import type { PaymentMethod } from '@/types';
import AppText from '@/components/ui/AppText';
import PressableScale from '@/components/ui/PressableScale';

export const METHODS: { id: PaymentMethod; label: string; desc: string; icon: IconName }[] = [
  { id: 'QRIS', label: 'QRIS', desc: 'Scan dengan e-wallet / m-banking', icon: 'qr-code-outline' },
  { id: 'TRANSFER', label: 'Transfer Bank', desc: 'Virtual account BCA, Mandiri, BNI', icon: 'business-outline' },
  { id: 'EWALLET', label: 'E-Wallet', desc: 'GoPay, OVO, DANA, ShopeePay', icon: 'wallet-outline' },
  { id: 'CASH', label: 'Bayar di Kasir', desc: 'Tunai / kartu di bengkel', icon: 'cash-outline' },
];

type Props = { value: PaymentMethod | null; onChange: (m: PaymentMethod) => void };

export default function PaymentMethodSheet({ value, onChange }: Props) {
  return (
    <View style={{ gap: 10 }}>
      {METHODS.map((m) => {
        const active = value === m.id;
        return (
          <PressableScale
            key={m.id}
            onPress={() => onChange(m.id)}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, backgroundColor: colors.surfaceAlt, borderWidth: active ? 2 : 1, borderColor: active ? colors.primary : colors.border }}
          >
            <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={m.icon} size={21} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="h3">{m.label}</AppText>
              <AppText variant="caption" color={colors.textMuted}>{m.desc}</AppText>
            </View>
            <Ionicons name={active ? 'radio-button-on' : 'radio-button-off'} size={22} color={active ? colors.primary : colors.textDim} />
          </PressableScale>
        );
      })}
    </View>
  );
}
