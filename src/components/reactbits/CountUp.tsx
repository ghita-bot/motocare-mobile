/** React Bits "CountUp" -> React Native */
import { useEffect, useState } from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import { colors, font } from '@/constants/theme';

type Props = {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  format?: (n: number) => string;
  style?: StyleProp<TextStyle>;
};

export default function CountUp({ to, from = 0, duration = 1200, prefix = '', suffix = '', format = (n) => String(Math.round(n)), style }: Props) {
  const [val, setVal] = useState(from);
  useEffect(() => {
    const start = Date.now();
    let raf = 0;
    const tick = () => {
      const t = Math.min(1, (Date.now() - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(from + (to - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, from, duration]);

  return <Text style={[{ color: colors.text, fontFamily: font.extrabold, fontSize: 22 }, style]}>{prefix}{format(val)}{suffix}</Text>;
}
