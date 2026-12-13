import { ActivityIndicator, View } from 'react-native';
import { colors } from '@/constants/theme';

export default function LoadingView({ height = 240 }: { height?: number }) {
  return (
    <View style={{ height, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator color={colors.primary} size="large" />
    </View>
  );
}
