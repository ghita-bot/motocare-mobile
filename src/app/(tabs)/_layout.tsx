import { Tabs } from 'expo-router';
import DockTabBar from '@/components/navigation/DockTabBar';

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <DockTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Beranda' }} />
      <Tabs.Screen name="services" options={{ title: 'Servis' }} />
      <Tabs.Screen name="bookings" options={{ title: 'Booking' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
    </Tabs>
  );
}
