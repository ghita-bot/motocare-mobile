import type { ComponentType, ReactElement, ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import RNMaskedView from '@react-native-masked-view/masked-view';

type Props = { maskElement: ReactElement; style?: StyleProp<ViewStyle>; children?: ReactNode };

/** Wrapper tipis agar MaskedView kompatibel dengan type React 19. */
export const MaskedView = RNMaskedView as unknown as ComponentType<Props>;
