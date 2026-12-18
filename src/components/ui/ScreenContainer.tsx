import AppText from './AppText';
import Button from './Button';
import { ReactNode } from 'react';
import { RefreshControl, ScrollView, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/constants/theme';
import { BlurView } from 'expo-blur';
import AuroraBackground from '@/components/reactbits/AuroraBackground';

type Props = {
  children: ReactNode;
  error?: string | null;
  onRetry?: () => void;
  scroll?: boolean;
  tabbed?: boolean; // beri ruang untuk dock tab bar
  aurora?: boolean;
  padded?: boolean;
  footer?: ReactNode;
  header?: ReactNode;
  refreshing?: boolean;
  onRefresh?: () => void;
  contentStyle?: StyleProp<ViewStyle>;
};

export default function ScreenContainer({ children, error, onRetry, scroll = true, tabbed, aurora = true, padded = true, footer, header, refreshing, onRefresh, contentStyle }: Props) {
  const insets = useSafeAreaInsets();
  const bottom = tabbed ? 120 : footer ? 24 : insets.bottom + 24;

  const body = error ? <View accessibilityRole="alert" style={{ paddingVertical: 24, gap: 12 }}><AppText color={colors.danger}>{error}</AppText>{onRetry && <Button title="Coba Lagi" onPress={onRetry} />}</View> : children;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, paddingTop: insets.top }}>
      {aurora && <AuroraBackground />}
      {header}
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[{ paddingBottom: bottom, paddingHorizontal: padded ? 20 : 0 }, contentStyle]}
          refreshControl={onRefresh ? <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={colors.primary} /> : undefined}
        >
          {body}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1, paddingHorizontal: padded ? 20 : 0 }, contentStyle]}>{body}</View>
      )}
      {footer && !error && (
        <View style={{ overflow: 'hidden', borderTopWidth: 1, borderTopColor: colors.glassBorder, backgroundColor: 'rgba(14,15,18,0.55)' }}>
          <BlurView intensity={40} tint="dark" blurMethod="none" style={StyleSheet.absoluteFill} pointerEvents="none" />
          <View style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: insets.bottom + 12 }}>{footer}</View>
        </View>
      )}
    </View>
  );
}
