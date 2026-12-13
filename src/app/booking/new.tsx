import { useState } from 'react';
import { Alert, View } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { bookingService } from '@/services/bookingService';
import { useBookingDraft } from '@/store/bookingDraftStore';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import Button from '@/components/ui/Button';
import Stepper from '@/components/reactbits/Stepper';
import VehicleStep from '@/components/booking/steps/VehicleStep';
import BranchStep from '@/components/booking/steps/BranchStep';
import ServiceStep from '@/components/booking/steps/ServiceStep';
import ScheduleStep from '@/components/booking/steps/ScheduleStep';
import ConfirmStep from '@/components/booking/steps/ConfirmStep';

const STEPS = ['Motor', 'Cabang', 'Layanan', 'Jadwal', 'Konfirmasi'];

export default function NewBookingScreen() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const d = useBookingDraft();

  const canNext = [!!d.vehicleId, !!d.branchId, d.serviceIds.length > 0, !!d.date && !!d.time, true][step];

  const submit = async () => {
    try {
      setSubmitting(true);
      const b = await bookingService.create({
        vehicleId: d.vehicleId!, branchId: d.branchId!, serviceIds: d.serviceIds,
        bookingDate: d.date!, bookingTime: d.time!, notes: d.notes || undefined,
      });
      d.reset();
      router.replace({ pathname: '/booking/success', params: { id: b.id } });
    } catch (e) {
      Alert.alert('Booking gagal', e instanceof Error ? e.message : 'Coba lagi nanti');
    } finally {
      setSubmitting(false);
    }
  };

  const close = () => {
    if (!d.vehicleId && !d.branchId) { d.reset(); router.back(); return; }
    Alert.alert('Batalkan booking?', 'Data yang sudah dipilih akan dihapus.', [
      { text: 'Lanjutkan', style: 'cancel' },
      { text: 'Batalkan', style: 'destructive', onPress: () => { d.reset(); router.back(); } },
    ]);
  };

  return (
    <ScreenContainer
      header={
        <View>
          <AppHeader title="Booking Servis" showBack={false} right={<Button title="Tutup" size="sm" variant="ghost" onPress={close} />} />
          <View style={{ paddingHorizontal: 12, paddingBottom: 12 }}><Stepper steps={STEPS} current={step} /></View>
        </View>
      }
      footer={
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {step > 0 && <Button title="Kembali" variant="secondary" onPress={() => setStep(step - 1)} style={{ flex: 1 }} />}
          <Button
            title={step === STEPS.length - 1 ? 'Konfirmasi Booking' : 'Lanjut'}
            icon={step === STEPS.length - 1 ? 'checkmark-circle' : undefined}
            disabled={!canNext}
            loading={submitting}
            onPress={() => (step === STEPS.length - 1 ? submit() : setStep(step + 1))}
            style={{ flex: 2 }}
          />
        </View>
      }
    >
      <Animated.View key={step} entering={FadeInRight.duration(280)} exiting={FadeOutLeft.duration(150)}>
        {step === 0 && <VehicleStep />}
        {step === 1 && <BranchStep />}
        {step === 2 && <ServiceStep />}
        {step === 3 && <ScheduleStep />}
        {step === 4 && <ConfirmStep />}
      </Animated.View>
    </ScreenContainer>
  );
}
