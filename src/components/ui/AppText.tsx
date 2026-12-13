import { Text, TextProps, TextStyle } from 'react-native';
import { colors, font } from '@/constants/theme';

export type TextVariant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'bodyMd' | 'caption' | 'label' | 'tiny';

const variants: Record<TextVariant, TextStyle> = {
  display: { fontFamily: font.extrabold, fontSize: 34, lineHeight: 40, letterSpacing: -0.5 },
  h1: { fontFamily: font.bold, fontSize: 26, lineHeight: 32 },
  h2: { fontFamily: font.bold, fontSize: 20, lineHeight: 26 },
  h3: { fontFamily: font.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: font.regular, fontSize: 14, lineHeight: 21 },
  bodyMd: { fontFamily: font.medium, fontSize: 14, lineHeight: 21 },
  caption: { fontFamily: font.regular, fontSize: 12, lineHeight: 17 },
  label: { fontFamily: font.semibold, fontSize: 12, lineHeight: 16, letterSpacing: 0.3 },
  tiny: { fontFamily: font.medium, fontSize: 10, lineHeight: 14 },
};

type Props = TextProps & { variant?: TextVariant; color?: string; align?: TextStyle['textAlign'] };

export default function AppText({ variant = 'body', color = colors.text, align, style, ...rest }: Props) {
  return <Text {...rest} style={[variants[variant], { color, textAlign: align }, style]} />;
}
