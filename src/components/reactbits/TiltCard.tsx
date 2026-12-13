/** React Bits "TiltCard" -> React Native (geser horizontal untuk memiringkan, kembali dengan spring) */
import { ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

type Props = { children: ReactNode; style?: StyleProp<ViewStyle>; maxTilt?: number };

export default function TiltCard({ children, style, maxTilt = 14 }: Props) {
  const rx = useSharedValue(0);
  const ry = useSharedValue(0);
  const w = useSharedValue(1);
  const h = useSharedValue(1);

  const pan = Gesture.Pan()
    .activeOffsetX([-6, 6])
    .failOffsetY([-14, 14])
    .onUpdate((e) => {
      const nx = Math.max(-1, Math.min(1, (e.x - w.value / 2) / (w.value / 2)));
      const ny = Math.max(-1, Math.min(1, (e.y - h.value / 2) / (h.value / 2)));
      ry.value = nx * maxTilt;
      rx.value = -ny * maxTilt;
    })
    .onFinalize(() => {
      rx.value = withSpring(0, { damping: 10 });
      ry.value = withSpring(0, { damping: 10 });
    });

  const anim = useAnimatedStyle(() => ({
    transform: [{ perspective: 900 }, { rotateX: `${rx.value}deg` }, { rotateY: `${ry.value}deg` }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={[style, anim]}
        onLayout={(e) => {
          w.value = e.nativeEvent.layout.width;
          h.value = e.nativeEvent.layout.height;
        }}
      >
        {children}
      </Animated.View>
    </GestureDetector>
  );
}
