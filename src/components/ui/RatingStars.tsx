import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/theme';
import PressableScale from './PressableScale';

type Props = { value: number; onChange?: (v: number) => void; size?: number };

export default function RatingStars({ value, onChange, size = 28 }: Props) {
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <PressableScale key={i} disabled={!onChange} onPress={() => onChange?.(i)} scaleTo={0.8}>
          <Ionicons name={i <= value ? 'star' : 'star-outline'} size={size} color={i <= value ? colors.accent : colors.textDim} />
        </PressableScale>
      ))}
    </View>
  );
}
