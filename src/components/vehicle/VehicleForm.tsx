import { useState } from 'react';
import { View } from 'react-native';
import type { Vehicle } from '@/types';
import type { VehicleInput } from '@/services/vehicleService';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

type Props = { initial?: Vehicle; submitLabel: string; loading?: boolean; onSubmit: (v: VehicleInput) => void };

export default function VehicleForm({ initial, submitLabel, loading, onSubmit }: Props) {
  const [f, setF] = useState({
    brand: initial?.brand ?? '',
    model: initial?.model ?? '',
    licensePlate: initial?.licensePlate ?? '',
    year: initial ? String(initial.year) : '',
    color: initial?.color ?? '',
    mileage: initial ? String(initial.mileage) : '',
    engineNumber: initial?.engineNumber ?? '',
    frameNumber: initial?.frameNumber ?? '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: keyof typeof f) => (t: string) => setF((p) => ({ ...p, [k]: t }));

  const submit = () => {
    const e: Record<string, string> = {};
    if (!f.brand.trim()) e.brand = 'Merek wajib diisi';
    if (!f.model.trim()) e.model = 'Model wajib diisi';
    if (!f.licensePlate.trim()) e.licensePlate = 'Plat nomor wajib diisi';
    if (!f.engineNumber.trim()) e.engineNumber = 'Nomor mesin wajib diisi';
    if (!f.frameNumber.trim()) e.frameNumber = 'Nomor rangka wajib diisi';
    if (!Number.isInteger(Number(f.mileage)) || Number(f.mileage) < (initial?.mileage ?? 0)) e.mileage = 'Kilometer tidak boleh berkurang';
    const y = Number(f.year);
    if (!y || y < 1990 || y > new Date().getFullYear() + 1) e.year = 'Tahun tidak valid';
    setErrors(e);
    if (Object.keys(e).length) return;
    onSubmit({
      brand: f.brand.trim(), model: f.model.trim(), licensePlate: f.licensePlate.trim().toUpperCase(),
      engineNumber: f.engineNumber.trim().toUpperCase(), frameNumber: f.frameNumber.trim().toUpperCase(),
      year: y, color: f.color.trim() || '-', mileage: Number(f.mileage) || 0,
    });
  };

  return (
    <View style={{ gap: 14 }}>
      <Input label="Merek" icon="ribbon-outline" placeholder="Honda, Yamaha, ..." value={f.brand} onChangeText={set('brand')} error={errors.brand} />
      <Input label="Model" icon="bicycle-outline" placeholder="Vario 160, NMAX, ..." value={f.model} onChangeText={set('model')} error={errors.model} />
      <Input label="Plat Nomor" icon="card-outline" placeholder="B 1234 ABC" autoCapitalize="characters" value={f.licensePlate} onChangeText={set('licensePlate')} error={errors.licensePlate} />
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1 }}><Input label="Tahun" placeholder="2022" keyboardType="number-pad" maxLength={4} value={f.year} onChangeText={set('year')} error={errors.year} /></View>
        <View style={{ flex: 1 }}><Input label="Warna" placeholder="Merah" value={f.color} onChangeText={set('color')} /></View>
      </View>
      <Input label="Nomor Mesin" autoCapitalize="characters" value={f.engineNumber} onChangeText={set('engineNumber')} error={errors.engineNumber} />
      <Input label="Nomor Rangka" autoCapitalize="characters" value={f.frameNumber} onChangeText={set('frameNumber')} error={errors.frameNumber} />
      <Input error={errors.mileage} label="Kilometer Saat Ini" icon="speedometer-outline" placeholder="0" keyboardType="number-pad" value={f.mileage} onChangeText={set('mileage')} />
      <Button title={submitLabel} onPress={submit} loading={loading} style={{ marginTop: 8 }} />
    </View>
  );
}
