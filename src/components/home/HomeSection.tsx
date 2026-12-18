import type { ReactNode } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, type IconName } from '@/constants/theme';
import AppText from '@/components/ui/AppText';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Glass from '@/components/ui/Glass';
import SectionHeader from '@/components/ui/SectionHeader';

type Props = {
  title: string;
  action: string;
  onAction: () => void;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  hasData: boolean;
  onRetry: () => void;
  icon: IconName;
  emptyTitle: string;
  emptyDescription: string;
  emptyAction: string;
  onEmptyAction: () => void;
  horizontal?: boolean;
  cardWidth?: number;
  cardHeight?: number;
  children: ReactNode;
};

export default function HomeSection({ title, action, onAction, loading, refreshing, error, hasData, onRetry, icon, emptyTitle, emptyDescription, emptyAction, onEmptyAction, horizontal, cardWidth, cardHeight = 154, children }: Props) {
  const rail = (content: ReactNode) => horizontal ? (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20, flexGrow: 0 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 4, gap: 12, alignItems: 'stretch' }}>
      {content}
    </ScrollView>
  ) : <View style={{ gap: 12 }}>{content}</View>;

  return (
    <View style={{ marginTop: 28 }}>
      <SectionHeader title={title} action={action} onAction={onAction} />
      {!hasData && loading ? (
        <View accessibilityRole="progressbar" accessibilityLabel={`Memuat ${title.toLowerCase()}`} accessibilityState={{ busy: true }}>
          {rail([0, 1].map(index => (
            <Glass key={index} sheen={false} style={{ width: cardWidth, height: cardHeight, padding: 16, gap: 14 }}>
              <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: colors.surfaceHigh }} />
              <View style={{ width: '75%', height: 14, borderRadius: 6, backgroundColor: colors.surfaceHigh }} />
              <View style={{ width: '48%', height: 12, borderRadius: 6, backgroundColor: colors.surfaceAlt }} />
            </Glass>
          )))}
        </View>
      ) : !hasData ? (
        <View accessibilityRole={error ? 'alert' : undefined}>
          <Card style={{ padding: 20, gap: 14 }}>
            <View style={{ flexDirection: 'row', gap: 14, alignItems: 'flex-start' }}>
              <View style={{ padding: 12, borderRadius: 14, backgroundColor: colors.primarySoft }}>
                <Ionicons name={error ? 'cloud-offline-outline' : icon} size={24} color={colors.primary} />
              </View>
              <View style={{ flex: 1, gap: 6 }}>
                <AppText variant="h3">{error ? 'Data belum dapat dimuat' : emptyTitle}</AppText>
                <AppText color={colors.textMuted}>{error ? 'Coba lagi untuk melihat informasi terbaru di bagian ini.' : emptyDescription}</AppText>
              </View>
            </View>
            <Button title={error ? 'Coba lagi' : emptyAction} onPress={error ? onRetry : onEmptyAction} variant="secondary" size="sm" />
          </Card>
        </View>
      ) : (
        <View style={{ gap: 10 }}>
          {rail(children)}
          {error ? (
            <View accessibilityRole="alert" style={{ gap: 8 }}>
              <AppText variant="caption" color={colors.textMuted}>Pembaruan belum berhasil. Data terakhir tetap ditampilkan.</AppText>
              <Button title="Coba lagi" onPress={onRetry} variant="secondary" size="sm" />
            </View>
          ) : refreshing ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <ActivityIndicator size="small" color={colors.primary} />
              <AppText variant="caption" color={colors.textMuted}>Memperbarui data…</AppText>
            </View>
          ) : null}
        </View>
      )}
    </View>
  );
}
