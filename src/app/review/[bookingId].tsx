import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { colors } from '@/constants/theme';
import { bookingService } from '@/services/bookingService';
import { reviewService } from '@/services/miscService';
import { useFetch } from '@/hooks/useFetch';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import RatingStars from '@/components/ui/RatingStars';
import LoadingView from '@/components/ui/LoadingView';

const LABEL = ['', 'Sangat buruk', 'Kurang puas', 'Cukup', 'Puas', 'Sangat puas!'];

export default function ReviewScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const { data: b, loading, error, reload } = useFetch(() => bookingService.get(bookingId), [bookingId]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [sending, setSending] = useState(false);

  const send = async () => {
    try {
      setSending(true);
      await reviewService.create({ bookingId, rating, comment });
      Alert.alert('Terima kasih!', 'Ulasan Anda sangat berarti bagi kami.', [{ text: 'OK', onPress: () => router.back() }]);
    } catch (e) {
      Alert.alert('Gagal', e instanceof Error ? e.message : 'Coba lagi');
    } finally {
      setSending(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer error={error} onRetry={reload} header={<AppHeader title="Beri Ulasan" />} footer={<Button title="Kirim Ulasan" icon="send" loading={sending} onPress={send} />}>
        {loading || !b ? <LoadingView /> : (
          <View style={{ gap: 18 }}>
            <Card style={{ alignItems: 'center', gap: 14, paddingVertical: 24 }}>
              <AppText variant="caption" color={colors.textMuted}>Bagaimana servis di</AppText>
              <AppText variant="h2" align="center">{b.branch.name.replace('MotoCare ', '')}?</AppText>
              <RatingStars value={rating} onChange={setRating} size={38} />
              <AppText variant="h3" color={colors.accent}>{LABEL[rating]}</AppText>
            </Card>
            <Input label="Ceritakan pengalaman Anda (opsional)" placeholder="Mekanik ramah, pengerjaan cepat..." multiline value={comment} onChangeText={setComment} style={{ minHeight: 90, textAlignVertical: 'top' }} />
          </View>
        )}
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
