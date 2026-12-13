/** React Bits "GradientText" -> React Native */
import { Text, TextStyle } from 'react-native';
import { MaskedView } from './MaskedViewCompat';
import { LinearGradient } from 'expo-linear-gradient';
import { font } from '@/constants/theme';

type Props = { children: string; style?: TextStyle; colors?: readonly [string, string, ...string[]] };

export default function GradientText({ children, style, colors: c = ['#E0794D', '#D9A441', '#E0794D'] }: Props) {
  const base: TextStyle = { fontFamily: font.extrabold, fontSize: 32, ...style };
  return (
    <MaskedView maskElement={<Text style={[base, { backgroundColor: 'transparent' }]}>{children}</Text>}>
      <LinearGradient colors={c} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
        <Text style={[base, { opacity: 0 }]}>{children}</Text>
      </LinearGradient>
    </MaskedView>
  );
}
