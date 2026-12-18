import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { branchService } from '@/services/branchService';
import { useAuthStore } from '@/store/authStore';
import { useFetch } from '@/hooks/useFetch';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import SearchBar from '@/components/ui/SearchBar';
import Chip from '@/components/ui/Chip';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import BranchCard from '@/components/branch/BranchCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

const CITIES = ['Semua', 'Jakarta', 'Depok', 'Bogor'];

export default function BranchesScreen() {
  const [q, setQ] = useState('');
  const [city, setCity] = useState('Semua');
  const defaultId = useAuthStore((s) => s.user?.defaultBranchId);
  const { data, loading, error, reload } = useFetch(() => branchService.list(q), [q]);
  const list = (data ?? []).filter((b) => city === 'Semua' || b.city === city);

  return (
    <ScreenContainer error={error} onRetry={reload} header={<AppHeader title="Cabang MotoCare" subtitle={`${data?.length ?? 0} cabang aktif`} />}>
      <View style={{ gap: 14 }}>
        <SearchBar value={q} onChangeText={setQ} placeholder="Cari cabang atau alamat..." />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {CITIES.map((c) => <Chip key={c} label={c} active={city === c} onPress={() => setCity(c)} />)}
        </ScrollView>
        {loading && !data ? <LoadingView /> : list.length === 0 ? (
          <EmptyState icon="storefront-outline" title="Cabang tidak ditemukan" />
        ) : list.map((b, i) => (
          <AnimatedItem key={b.id} index={i}><BranchCard branch={b} isDefault={defaultId === b.id} /></AnimatedItem>
        ))}
      </View>
    </ScreenContainer>
  );
}
