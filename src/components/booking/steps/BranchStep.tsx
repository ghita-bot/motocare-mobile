import EmptyState from '@/components/ui/EmptyState';
import { useState } from 'react';
import { View } from 'react-native';
import { useBookingDraft } from '@/store/bookingDraftStore';
import { useAuthStore } from '@/store/authStore';
import { branchService } from '@/services/branchService';
import { useFetch } from '@/hooks/useFetch';
import BranchCard from '@/components/branch/BranchCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';
import LoadingView from '@/components/ui/LoadingView';
import SearchBar from '@/components/ui/SearchBar';
import AppText from '@/components/ui/AppText';
import { colors } from '@/constants/theme';

export default function BranchStep() {
  const { branchId, setBranch } = useBookingDraft();
  const defaultBranch = useAuthStore((s) => s.user?.defaultBranchId);
  const [q, setQ] = useState('');
  const { data, loading, error, reload } = useFetch(() => branchService.list(q), [q]);

  if (error) return <EmptyState title="Gagal memuat data" subtitle={error} actionLabel="Coba Lagi" onAction={reload} />;

  return (
    <View style={{ gap: 12 }}>
      <AppText variant="body" color={colors.textMuted}>Anda bebas memilih cabang mana pun. Riwayat servis tetap tersimpan di satu akun.</AppText>
      <SearchBar value={q} onChangeText={setQ} placeholder="Cari cabang atau kota..." />
      {loading && !data ? <LoadingView height={160} /> : (
        data?.map((b, i) => (
          <AnimatedItem key={b.id} index={i}>
            <BranchCard branch={b} selected={branchId === b.id} isDefault={defaultBranch === b.id} onPress={() => setBranch(b.id)} />
          </AnimatedItem>
        ))
      )}
    </View>
  );
}
