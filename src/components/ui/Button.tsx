import { ActivityIndicator, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, IconName, radius } from '@/constants/theme';
import AppText from './AppText';
import PressableScale from './PressableScale';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'md' | 'sm';
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function Button({ title, onPress, variant = 'primary', size = 'md', icon, loading, disabled, style }: Props) {
  const h = size === 'md' ? 50 : 38;
  const fg = variant === 'primary' ? '#16110E' : variant === 'danger' ? colors.danger : colors.text;
  const bg =
    variant === 'primary' ? colors.primary
    : variant === 'secondary' ? colors.surfaceHigh
    : variant === 'danger' ? 'rgba(217,106,99,0.12)'
    : 'transparent';

  return (
    <PressableScale onPress={onPress} disabled={disabled || loading} scaleTo={0.97} style={[{ opacity: disabled ? 0.45 : 1 }, style]}>
      <View
        style={[
          styles.base,
          { height: h, backgroundColor: bg },
          variant === 'secondary' && { borderWidth: StyleSheet.hairlineWidth * 1.5, borderColor: colors.glassBorder },
          variant === 'danger' && { borderWidth: StyleSheet.hairlineWidth * 1.5, borderColor: 'rgba(217,106,99,0.4)' },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={fg} />
        ) : (
          <View style={styles.row}>
            {icon && <Ionicons name={icon} size={size === 'md' ? 17 : 15} color={fg} />}
            <AppText variant={size === 'md' ? 'h3' : 'label'} color={fg}>{title}</AppText>
          </View>
        )}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
