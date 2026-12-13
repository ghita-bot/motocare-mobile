import { ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Glass from './Glass';
import PressableScale from './PressableScale';

type Props = { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void };

export default function Card({ children, style, onPress }: Props) {
  const body = <Glass style={[{ padding: 16 }, style]}>{children}</Glass>;
  if (!onPress) return body;
  return (
    <PressableScale onPress={onPress} scaleTo={0.98}>
      {body}
    </PressableScale>
  );
}
