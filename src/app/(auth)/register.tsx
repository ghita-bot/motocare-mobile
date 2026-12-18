import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Link } from 'expo-router';
import { colors } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import BrandLogo from '@/components/ui/BrandLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

export default function RegisterScreen() {
  const register = useAuthStore((s) => s.register);
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const set = (k: keyof typeof f) => (t: string) => setF((p) => ({ ...p, [k]: t }));

  const submit = async () => {
    setError('');
    if (f.name.trim().length < 3) return setError('Nama minimal 3 karakter');
    if (!f.email.includes('@')) return setError('Format email tidak valid');
    if (f.phone.replace(/\D/g, '').length < 9) return setError('Nomor HP tidak valid');
    if (f.password.length < 10) return setError('Password minimal 10 karakter');
    try {
      setLoading(true);
      await register(f);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal mendaftar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer aurora header={<AppHeader title="" />}>
        <AnimatedItem style={{ gap: 14 }}>
          <BrandLogo size={56} />
          <View>
            <AppText variant="h1">Buat Akun</AppText>
            <AppText variant="body" color={colors.textMuted}>Satu akun untuk semua cabang MotoCare.</AppText>
          </View>
          <Input label="Nama Lengkap" icon="person-outline" placeholder="Nama Anda" value={f.name} onChangeText={set('name')} />
          <Input label="Email" icon="mail-outline" placeholder="nama@email.com" autoCapitalize="none" keyboardType="email-address" value={f.email} onChangeText={set('email')} />
          <Input label="No. HP" icon="call-outline" placeholder="08xx-xxxx-xxxx" keyboardType="phone-pad" value={f.phone} onChangeText={set('phone')} />
          <Input label="Password" icon="lock-closed-outline" placeholder="Minimal 10 karakter" secure value={f.password} onChangeText={set('password')} />
          {!!error && <AppText variant="caption" color={colors.danger}>{error}</AppText>}
          <Button title="Daftar" onPress={submit} loading={loading} style={{ marginTop: 6 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
            <AppText variant="body" color={colors.textMuted}>Sudah punya akun?</AppText>
            <Link href="/(auth)/login"><AppText variant="bodyMd" color={colors.primary}>Masuk</AppText></Link>
          </View>
        </AnimatedItem>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
