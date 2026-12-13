import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import { authService } from '@/services/authService';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

/** Dua tahap: (1) kirim kode ke email  (2) reset password dengan kode. Kode demo: 123456 */
export default function ForgotPasswordScreen() {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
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
    if (password.length < 6) throw new Error('Password minimal 6 karakter');
    await authService.resetPassword({ email, code, password });
    router.replace('/(auth)/login');
  });

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer aurora header={<AppHeader title="" />}>
        <AnimatedItem key={step} style={{ gap: 14 }}>
          <View>
            <AppText variant="h1">{step === 1 ? 'Lupa Password' : 'Reset Password'}</AppText>
            <AppText variant="body" color={colors.textMuted}>
              {step === 1 ? 'Masukkan email akun Anda. Kami akan mengirim kode verifikasi.' : `Masukkan kode yang dikirim ke ${email} (demo: 123456).`}
            </AppText>
          </View>
          {step === 1 ? (
            <Input label="Email" icon="mail-outline" placeholder="nama@email.com" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          ) : (
            <>
              <Input label="Kode Verifikasi" icon="key-outline" placeholder="6 digit" keyboardType="number-pad" maxLength={6} value={code} onChangeText={setCode} />
              <Input label="Password Baru" icon="lock-closed-outline" placeholder="Minimal 6 karakter" secure value={password} onChangeText={setPassword} />
            </>
          )}
          {!!error && <AppText variant="caption" color={colors.danger}>{error}</AppText>}
          <Button title={step === 1 ? 'Kirim Kode' : 'Ubah Password'} onPress={step === 1 ? sendCode : reset} loading={loading} />
        </AnimatedItem>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
