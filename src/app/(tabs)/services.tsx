import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { catalogService } from '@/services/catalogService';
import { useFetch } from '@/hooks/useFetch';
import ScreenContainer from '@/components/ui/ScreenContainer';
import AppHeader from '@/components/ui/AppHeader';
import SearchBar from '@/components/ui/SearchBar';
import Chip from '@/components/ui/Chip';
import LoadingView from '@/components/ui/LoadingView';
import EmptyState from '@/components/ui/EmptyState';
import ServiceCard from '@/components/service/ServiceCard';
import AnimatedItem from '@/components/reactbits/AnimatedItem';

export default function ServicesScreen() {
  const { data, loading, refreshing, refetch, error } = useFetch(catalogService.list);
  const categories = ['Semua', ...new Set((data ?? []).map(s => s.category))];
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Semua');

  const list = useMemo(
    () => (data ?? []).filter((s) => (cat === 'Semua' || s.category === cat) && s.name.toLowerCase().includes(q.toLowerCase())),
    [data, q, cat],
  );

  return (
    <ScreenContainer error={error} onRetry={refetch} tabbed header={<AppHeader title="Katalog Servis" subtitle="Estimasi harga & durasi" showBack={false} />} refreshing={refreshing} onRefresh={refetch}>
      <View style={{ gap: 14 }}>
        <SearchBar value={q} onChangeText={setQ} placeholder="Cari layanan..." />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} style={{ marginHorizontal: -20 }}>
          <View style={{ width: 12 }} />
          {categories.map((c) => <Chip key={c} label={c} active={cat === c} onPress={() => setCat(c)} />)}
          <View style={{ width: 12 }} />
        </ScrollView>
        {loading ? <LoadingView /> : list.length === 0 ? (
          <EmptyState icon="search-outline" title="Layanan tidak ditemukan" subtitle="Coba kata kunci atau kategori lain." />
        ) : (
          list.map((s, i) => (
            <AnimatedItem key={s.id} index={i}><ServiceCard service={s} /></AnimatedItem>
          ))
        )}
      </View>
    </ScreenContainer>
  );
}
