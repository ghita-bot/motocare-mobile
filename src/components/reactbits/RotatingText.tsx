/** React Bits "RotatingText" -> React Native (reanimated layout animations) */
import { useEffect, useState } from 'react';
import { StyleProp, TextStyle, View } from 'react-native';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { colors, font } from '@/constants/theme';

type Props = { words: string[]; interval?: number; height?: number; style?: StyleProp<TextStyle> };

export default function RotatingText({ words, interval = 2400, height = 40, style }: Props) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <View style={{ height, overflow: 'hidden' }}>
      <Animated.Text
        key={i}
        entering={FadeInDown.duration(450)}
        exiting={FadeOutUp.duration(300)}
        style={[{ position: 'absolute', left: 0, right: 0, color: colors.primary, fontFamily: font.extrabold, fontSize: 28 }, style]}
      >
        {words[i]}
      </Animated.Text>
    </View>
  );
}
