/** React Bits "BounceCards" -> React Native (kartu wair yang muncul dengan spring) */
import { useEffect } from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring } from 'react-native-reanimated';
import { IconName } from '@/constants/theme';
import AppText from '@/components/ui/AppText';
import PressableScale from '@/components/ui/PressableScale';

export type BounceCardItem = { title: string; subtitle: string; icon: IconName; colors: readonly [string, string]; onPress?: () => void };

const ROT = [-9, 0, 9];
const TX = [-92, 0, 92];
const TY = [14, 0, 14];

function BounceCard({ item, index }: { item: BounceCardItem; index: number }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(200 + index * 120, withSpring(1, { damping: 8, stiffness: 120 }));
  }, [index, p]);
  const anim = useAnimatedStyle(() => ({
    opacity: Math.min(1, p.value * 2),
    transform: [{ translateX: TX[index] * p.value }, { translateY: TY[index] * p.value }, { rotate: `${ROT[index] * p.value}deg` }, { scale: 0.6 + 0.4 * p.value }],
  }));

  return (
    <Animated.View style={[{ position: 'absolute', top: 8, zIndex: index === 1 ? 2 : 1 }, anim]}>
      <PressableScale onPress={item.onPress}>
        <LinearGradient colors={item.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 126, height: 164, borderRadius: 20, padding: 14, justifyContent: 'space-between', borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)' }}>
          <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.14)', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name={item.icon} size={20} color="#fff" />
          </View>
          <View>
            <AppText variant="h3" color="#fff">{item.title}</AppText>
            <AppText variant="caption" color="rgba(255,255,255,0.85)" numberOfLines={2}>{item.subtitle}</AppText>
          </View>
        </LinearGradient>
      </PressableScale>
    </Animated.View>
  );
}

export default function BounceCards({ items }: { items: BounceCardItem[] }) {
  return (
    <View style={{ height: 196, alignItems: 'center' }}>
      {items.slice(0, 3).map((it, i) => (
        <BounceCard key={it.title} item={it} index={i} />
      ))}
    </View>
  );
}
