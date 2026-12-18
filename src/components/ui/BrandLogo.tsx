import { View } from 'react-native';
import { Image } from 'expo-image';

export default function BrandLogo({ size = 48 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.22, padding: size * 0.1, backgroundColor: '#F4F4F5', flexShrink: 0 }}>
      <Image
        source={require('@/assets/brand/logo.png')}
        contentFit="contain"
        accessible
        accessibilityLabel="Logo MotoCare"
        style={{ width: '100%', height: '100%' }}
      />
    </View>
  );
}
