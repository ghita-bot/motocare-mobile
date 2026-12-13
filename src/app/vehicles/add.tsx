import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { vehicleService } from '@/services/vehicleService';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import VehicleForm from '@/components/vehicle/VehicleForm';

export default function AddVehicleScreen() {
  const [loading, setLoading] = useState(false);
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer header={<AppHeader title="Tambah Kendaraan" />}>
        <VehicleForm
          submitLabel="Simpan Kendaraan"
          loading={loading}
          onSubmit={async (v) => {
            try {
              setLoading(true);
              await vehicleService.create(v);
              router.back();
            } catch (e) {
              Alert.alert('Gagal', e instanceof Error ? e.message : 'Tidak dapat menyimpan');
            } finally {
              setLoading(false);
            }
          }}
        />
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
