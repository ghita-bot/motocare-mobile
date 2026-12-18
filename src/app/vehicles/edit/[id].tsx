import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { vehicleService } from '@/services/vehicleService';
import { useFetch } from '@/hooks/useFetch';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import LoadingView from '@/components/ui/LoadingView';
import VehicleForm from '@/components/vehicle/VehicleForm';

export default function EditVehicleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, loading, error, reload } = useFetch(() => vehicleService.get(id), [id]);
  const [saving, setSaving] = useState(false);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer error={error} onRetry={reload} header={<AppHeader title="Edit Kendaraan" />}>
        {loading || !data ? <LoadingView /> : (
          <VehicleForm
            initial={data}
            submitLabel="Simpan Perubahan"
            loading={saving}
            onSubmit={async (v) => {
              try {
                setSaving(true);
                await vehicleService.update(id, v);
                router.back();
              } catch (e) {
                Alert.alert('Gagal', e instanceof Error ? e.message : 'Tidak dapat menyimpan');
              } finally {
                setSaving(false);
              }
            }}
          />
        )}
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
