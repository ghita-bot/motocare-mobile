import { ReactNode } from 'react';
import { Platform, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '@/constants/theme';

type Props = {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  radius?: number;
  sheen?: boolean;
};

/**
 * Permukaan "frosted glass": blur latar + tint tipis + hairline border + sheen halus di sisi atas.
 * iOS = blur asli. Android = panel semi-transparan (blurMethod 'none').
 */
export default function Glass({ children, style, intensity = 28, radius = 20, sheen = true }: Props) {
  return (
    <View
      style={[
        {
          borderRadius: radius,
          overflow: 'hidden',
          borderWidth: StyleSheet.hairlineWidth * 1.5,
          borderColor: colors.glassBorder,
          backgroundColor: Platform.OS === 'ios' ? colors.glass : 'rgba(30,31,36,0.78)',
        },
        style,
      ]}
    >
      <BlurView intensity={intensity} tint="dark" blurMethod="none" style={StyleSheet.absoluteFill} pointerEvents="none" />
      {sheen && (
        <LinearGradient
          pointerEvents="none"
          colors={[colors.glassSheen, 'rgba(255,255,255,0)']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 0.7 }}
          style={StyleSheet.absoluteFill}
        />
      )}
      {children}
    </View>
  );
}
