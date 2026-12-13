import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, View } from 'react-native';
import { router } from 'expo-router';
import { authService } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import Avatar from '@/components/ui/Avatar';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function EditProfileScreen() {
  const { user, updateUser } = useAuthStore();
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (name.trim().length < 3) return Alert.alert('Nama minimal 3 karakter');
    try {
      setSaving(true);
      updateUser(await authService.updateProfile({ name: name.trim(), phone, email }));
      router.back();
    } catch (e) {
      Alert.alert('Gagal', e instanceof Error ? e.message : 'Coba lagi');
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer header={<AppHeader title="Edit Profil" />}>
        <View style={{ gap: 14 }}>
          <View style={{ alignItems: 'center', paddingVertical: 12 }}><Avatar name={name || 'U'} size={88} /></View>
          <Input label="Nama Lengkap" icon="person-outline" value={name} onChangeText={setName} />
          <Input label="Email" icon="mail-outline" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <Input label="No. HP" icon="call-outline" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
          <Button title="Simpan" onPress={save} loading={saving} style={{ marginTop: 8 }} />
        </View>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
