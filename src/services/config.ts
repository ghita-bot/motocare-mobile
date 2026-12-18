import Constants from 'expo-constants';
import { Platform } from 'react-native';

// In Expo Go, use the Metro host so a physical phone can reach the same Mac.
const metroHost = Constants.expoConfig?.hostUri?.split(':')[0];
const host = Platform.OS === 'web'
  ? (typeof window !== 'undefined' ? window.location.hostname : 'localhost')
  : metroHost || (Platform.OS === 'android' ? '10.0.2.2' : 'localhost');
export const API_BASE_URL = (process.env.EXPO_PUBLIC_API_BASE_URL || `http://${host}:8000/api/v1`).replace(/\/$/, '');
