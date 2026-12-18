import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { router } from 'expo-router';
import { colors } from '@/constants/theme';
import { authService } from '@/services/authService';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function ChangePasswordScreen() {
  const [oldPassword, setOld] = useState('');
  const [newPassword, setNew] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setError('');
    if (newPassword.length < 10) return setError('Password baru minimal 10 karakter');
    if (newPassword !== confirm) return setError('Konfirmasi password tidak sama');
    try {
      setSaving(true);
      await authService.changePassword({ oldPassword, newPassword });
      useAuthStore.getState().logout();
      router.replace('/(auth)/login');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal mengubah password');
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer header={<AppHeader title="Ubah Password" />}>
        <View style={{ gap: 14 }}>
          <Input label="Password Lama" icon="lock-closed-outline" secure value={oldPassword} onChangeText={setOld} />
          <Input label="Password Baru" icon="key-outline" secure value={newPassword} onChangeText={setNew} />
          <Input label="Konfirmasi Password Baru" icon="key-outline" secure value={confirm} onChangeText={setConfirm} />
          {!!error && <AppText variant="caption" color={colors.danger}>{error}</AppText>}
          <Button title="Ubah Password" onPress={save} loading={saving} style={{ marginTop: 8 }} />
        </View>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
