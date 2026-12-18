import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { colors } from '@/constants/theme';
import { authService } from '@/services/authService';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import BrandLogo from '@/components/ui/BrandLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

/** Laravel sends a reset link containing the token and email. */
export default function ForgotPasswordScreen() {
  const params = useLocalSearchParams<{ token?: string; email?: string }>();
  const [step, setStep] = useState<1 | 2>(params.token ? 2 : 1);
  const [email, setEmail] = useState(params.email ?? '');
  const [code, setCode] = useState(params.token ?? '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async (fn: () => Promise<void>) => {
    setError('');
    try {
      setLoading(true);
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  const sendCode = () => run(async () => {
    if (!email.includes('@')) throw new Error('Format email tidak valid');
    await authService.forgotPassword(email);
    setStep(2);
  });

  const reset = () => run(async () => {
    if (password.length < 10) throw new Error('Password minimal 10 karakter');
    await authService.resetPassword({ email, token: code, password });
    router.replace('/(auth)/login');
  });

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer aurora header={<AppHeader title="" />}>
        <AnimatedItem key={step} style={{ gap: 14 }}>
          <BrandLogo size={56} />
          <View>
            <AppText variant="h1">{step === 1 ? 'Lupa Password' : 'Reset Password'}</AppText>
            <AppText variant="body" color={colors.textMuted}>
              {step === 1 ? 'Masukkan email akun Anda. Jika akun terdaftar, kami akan mengirim tautan reset password.' : `Buka tautan dari email atau salin token reset untuk ${email}.`}
            </AppText>
          </View>
          {step === 1 ? (
            <Input label="Email" icon="mail-outline" placeholder="nama@email.com" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          ) : (
            <>
              <Input label="Token Reset" icon="key-outline" placeholder="Token dari tautan email" autoCapitalize="none" value={code} onChangeText={setCode} />
              <Input label="Password Baru" icon="lock-closed-outline" placeholder="Minimal 10 karakter" secure value={password} onChangeText={setPassword} />
            </>
          )}
          {!!error && <AppText variant="caption" color={colors.danger}>{error}</AppText>}
          <Button title={step === 1 ? 'Kirim Tautan Reset' : 'Ubah Password'} onPress={step === 1 ? sendCode : reset} loading={loading} />
        </AnimatedItem>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
