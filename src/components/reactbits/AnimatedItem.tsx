/** React Bits "AnimatedList" / "FadeContent" -> React Native (stagger fade-in tiap item) */
import { ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

type Props = { index?: number; children: ReactNode; style?: StyleProp<ViewStyle>; step?: number };

export default function AnimatedItem({ index = 0, children, style, step = 70 }: Props) {
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * step).duration(450).springify().damping(16)} style={style}>
      {children}
    </Animated.View>
  );
}
