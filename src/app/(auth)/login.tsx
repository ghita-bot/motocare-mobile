import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppText from '@/components/ui/AppText';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

export default function LoginScreen() {
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('rizky@motocare.id');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async () => {
    setError('');
    if (!email.includes('@')) return setError('Format email tidak valid');
    if (password.length < 6) return setError('Password minimal 6 karakter');
    try {
      setLoading(true);
      await login(email.trim(), password);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal masuk');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer contentStyle={{ paddingTop: 56 }}>
        <AnimatedItem index={0} style={{ alignItems: 'center', gap: 14, marginBottom: 32 }}>
          <View style={{ width: 64, height: 64, borderRadius: 20, backgroundColor: colors.surfaceHigh, borderWidth: 1, borderColor: colors.glassBorder, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="speedometer-outline" size={32} color={colors.text} />
          </View>
          <View style={{ alignItems: 'center', gap: 4 }}>
            <AppText variant="h1" style={{ fontSize: 30, letterSpacing: -0.5 }}>MotoCare</AppText>
            <AppText variant="body" color={colors.textMuted}>Servis motor, tertata rapi.</AppText>
          </View>
        </AnimatedItem>

        <AnimatedItem index={1} style={{ gap: 14 }}>
          <AppText variant="h1">Masuk</AppText>
          <Input label="Email" icon="mail-outline" placeholder="nama@email.com" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <Input label="Password" icon="lock-closed-outline" placeholder="••••••••" secure value={password} onChangeText={setPassword} />
          {!!error && <AppText variant="caption" color={colors.danger}>{error}</AppText>}
          <Link href="/(auth)/forgot-password" style={{ alignSelf: 'flex-end' }}>
            <AppText variant="label" color={colors.primary}>Lupa password?</AppText>
          </Link>
          <Button title="Masuk" onPress={submit} loading={loading} />
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 8 }}>
            <AppText variant="body" color={colors.textMuted}>Belum punya akun?</AppText>
            <Link href="/(auth)/register"><AppText variant="bodyMd" color={colors.primary}>Daftar</AppText></Link>
          </View>
          <AppText variant="caption" color={colors.textDim} align="center" style={{ marginTop: 8 }}>Mode demo: akun sudah terisi otomatis</AppText>
        </AnimatedItem>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
