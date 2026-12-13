/**
 * React Bits "BlurText" -> React Native
 * (RN tidak punya CSS blur, jadi efeknya fade + slide + scale per kata/huruf.)
 */
import { useEffect } from 'react';
import { StyleProp, TextStyle, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { colors, font } from '@/constants/theme';

type Props = { text: string; animateBy?: 'words' | 'letters'; delay?: number; style?: StyleProp<TextStyle> };

function Piece({ label, index, delay, style }: { label: string; index: number; delay: number; style?: StyleProp<TextStyle> }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(index * delay, withTiming(1, { duration: 550, easing: Easing.out(Easing.cubic) }));
  }, [index, delay, p]);
  const anim = useAnimatedStyle(() => ({
    opacity: p.value,
    transform: [{ translateY: (1 - p.value) * 14 }, { scale: 0.92 + p.value * 0.08 }],
  }));
  return <Animated.Text style={[{ color: colors.text, fontFamily: font.bold, fontSize: 24 }, style, anim]}>{label}</Animated.Text>;
}

export default function BlurText({ text, animateBy = 'words', delay = 90, style }: Props) {
  const parts = animateBy === 'words' ? text.split(' ').map((w, i, a) => (i < a.length - 1 ? w + ' ' : w)) : text.split('');
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {parts.map((p, i) => (
        <Piece key={i} label={p} index={i} delay={delay} style={style} />
      ))}
    </View>
  );
}
