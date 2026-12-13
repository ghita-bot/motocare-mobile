import { Pressable, View } from 'react-native';
import { colors } from '@/constants/theme';
import AppText from './AppText';

type Props = { title: string; action?: string; onAction?: () => void };

export default function SectionHeader({ title, action, onAction }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
      <AppText variant="h2">{title}</AppText>
      {action && (
        <Pressable onPress={onAction} hitSlop={8}>
          <AppText variant="label" color={colors.primary}>{action}</AppText>
        </Pressable>
      )}
    </View>
  );
}
