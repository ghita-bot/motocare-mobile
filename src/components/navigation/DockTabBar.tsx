/** Terinspirasi React Bits "Dock": tab bar mengambang, ikon aktif membesar + label muncul. */
import { ComponentProps, Fragment, useEffect } from 'react';
import { View } from 'react-native';
import { router, Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, IconName } from '@/constants/theme';
import Glass from '@/components/ui/Glass';
import AppText from '@/components/ui/AppText';
import PressableScale from '@/components/ui/PressableScale';

// Diturunkan dari <Tabs tabBar> supaya tidak bergantung pada paket @react-navigation tertentu
type BottomTabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

const META: Record<string, { label: string; icon: IconName; iconActive: IconName }> = {
  index: { label: 'Beranda', icon: 'home-outline', iconActive: 'home' },
  services: { label: 'Servis', icon: 'construct-outline', iconActive: 'construct' },
  bookings: { label: 'Booking', icon: 'calendar-outline', iconActive: 'calendar' },
  profile: { label: 'Profil', icon: 'person-outline', iconActive: 'person' },
};

function DockItem({ name, focused, onPress }: { name: string; focused: boolean; onPress: () => void }) {
  const m = META[name];
  const s = useSharedValue(focused ? 1 : 0);
  useEffect(() => {
    s.value = withSpring(focused ? 1 : 0, { damping: 13, stiffness: 180 });
  }, [focused, s]);
  const icon = useAnimatedStyle(() => ({ transform: [{ scale: 1 + s.value * 0.18 }, { translateY: -s.value * 2 }] }));
  const dot = useAnimatedStyle(() => ({ opacity: s.value, transform: [{ scale: s.value }] }));

  return (
    <PressableScale onPress={onPress} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 }} scaleTo={0.88}>
      <Animated.View style={icon}>
        <Ionicons name={focused ? m.iconActive : m.icon} size={22} color={focused ? colors.primary : colors.textDim} />
      </Animated.View>
      <AppText variant="tiny" color={focused ? colors.primary : colors.textDim}>{m.label}</AppText>
      <Animated.View style={[{ position: 'absolute', bottom: -4, width: 4, height: 4, borderRadius: 2, backgroundColor: colors.primary }, dot]} />
    </PressableScale>
  );
}

export default function DockTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 16, right: 16, bottom: Math.max(insets.bottom, 12) }}>
      <Glass
        radius={30}
        intensity={55}
        style={{ flexDirection: 'row', alignItems: 'center', height: 68, paddingHorizontal: 8, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 24, shadowOffset: { width: 0, height: 12 }, elevation: 12 }}
      >
        {state.routes.map((route, i) => (
          <Fragment key={route.key}>
            {i === 2 && (
              <View style={{ width: 60, alignItems: 'center' }}>
                <PressableScale onPress={() => router.push('/booking/new')} scaleTo={0.9} style={{}}>
                  <View
                    style={{
                      width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary,
                                          }}
                  >
                    <Ionicons name="add" size={28} color="#16110E" />
                  </View>
                </PressableScale>
              </View>
            )}
            <DockItem
              name={route.name}
              focused={state.index === i}
              onPress={() => {
                const e = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (state.index !== i && !e.defaultPrevented) navigateToTab(route.key);
              }}
            />
          </Fragment>
        ))}
      </Glass>
    </View>
  );
}
