import { router } from 'expo-router';
import BounceCards from '@/components/reactbits/BounceCards';

export default function PromoSection() {
  return (
    <BounceCards
      items={[
        { title: 'Diskon 20%', subtitle: 'Servis CVT akhir pekan ini', icon: 'pricetag-outline', colors: ['#8A5238', '#4A2F22'], onPress: () => router.push('/service/sv-5') },
        { title: 'Gratis Cek', subtitle: '20 titik pemeriksaan motor', icon: 'shield-checkmark-outline', colors: ['#4A5F8A', '#2A3550'], onPress: () => router.push('/booking/new') },
        { title: 'Poles Body', subtitle: 'Cuci + poles hemat 15%', icon: 'sparkles-outline', colors: ['#3F6B6E', '#243E40'], onPress: () => router.push('/service/sv-10') },
      ]}
    />
  );
}
