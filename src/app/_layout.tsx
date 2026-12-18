import { useEffect } from 'react';
import { Stack, useRootNavigationState, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { colors } from '@/constants/theme';
import { authService } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

SplashScreen.preventAutoHideAsync();

/** Redirect berdasarkan status login. Otorisasi sebenarnya tetap wajib di backend. */
function useAuthGuard() {
  const segments = useSegments();
  const router = useRouter();
  const navState = useRootNavigationState();
  const { token, hydrated } = useAuthStore();

  useEffect(() => {
    if (!navState?.key || !hydrated) return;
    const inAuth = segments[0] === '(auth)';
    if (!token && !inAuth) router.replace('/(auth)/login');
    else if (token && inAuth) router.replace('/(tabs)');
  }, [token, hydrated, segments, navState?.key, router]);
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });
  const hydrated = useAuthStore((s) => s.hydrated);

  useAuthGuard();
  const token = useAuthStore(s => s.token);
  useEffect(() => {
    if (!hydrated || !token) return;
    authService.me().then(user => {
      if (useAuthStore.getState().token !== token) return;
      if (user.role !== 'CUSTOMER') useAuthStore.getState().logout();
      else useAuthStore.getState().updateUser(user);
    }).catch(() => undefined);
  }, [hydrated, token]);

  useEffect(() => {
    if (fontsLoaded && hydrated) SplashScreen.hideAsync();
  }, [fontsLoaded, hydrated]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg }, animation: 'slide_from_right' }}>
          <Stack.Screen name="(auth)" options={{ animation: 'fade' }} />
          <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
          <Stack.Screen name="booking/new" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
