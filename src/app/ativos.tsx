import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { AssetRow } from '@/components/asset-row';
import { EmptyState } from '@/components/empty-state';
import { FilterTabs, type FilterOption } from '@/components/filter-tabs';
import { SearchField } from '@/components/search-field';
import { SkeletonList } from '@/components/skeleton';
import { TabBar } from '@/components/tab-bar';
import { useData } from '@/data/data-provider';
import type { AssetStatus } from '@/data/types';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

type AssetFilter = 'all' | AssetStatus;

const FILTERS: FilterOption<AssetFilter>[] = [
  { value: 'all', label: 'Todos' },
  { value: 'available', label: 'Disponíveis' },
  { value: 'inUse', label: 'Em uso' },
  { value: 'inMaintenance', label: 'Em manutenção' },
  { value: 'discarded', label: 'Descartados' },
];

export default function AssetsScreen() {
  const { colors } = useTheme();
  const { assets } = useData();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<AssetFilter>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timeout);
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return assets.filter((asset) => {
      if (filter !== 'all' && asset.status !== filter) return false;
      if (!term) return true;

      return [asset.name, asset.code, asset.sector, asset.location, asset.category, asset.brand]
        .join(' ')
        .toLowerCase()
        .includes(term);
    });
  }, [assets, filter, search]);

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.page }]}>
      <AppHeader onMenu={() => router.replace('/menu')} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headingRow}>
          <View style={styles.headingText}>
            <Text style={[styles.title, { color: colors.text }]}>Ativos</Text>
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>
              Equipamentos da Unidade Tijuca.
            </Text>
          </View>

          <View style={[styles.countBadge, { backgroundColor: colors.brandSoft }]}>
            <Text style={[styles.countText, { color: colors.tabActiveText }]}>
              {String(filtered.length).padStart(2, '0')}
            </Text>
          </View>
        </View>

        <SearchField
          value={search}
          onChangeText={setSearch}
          placeholder="Buscar por nome, código ou local..."
        />

        <FilterTabs options={FILTERS} value={filter} onChange={setFilter} />

        <View
          style={[
            styles.listCard,
            { backgroundColor: colors.surfaceRaised, borderColor: colors.border },
          ]}>
          {loading ? (
            <View style={styles.listPadding}>
              <SkeletonList rows={5} />
            </View>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon="cube-outline"
              title="Nenhum ativo encontrado"
              description="Ajuste a busca ou o filtro para localizar outro equipamento."
            />
          ) : (
            filtered.map((asset, index) => (
              <View
                key={asset.id}
                style={[
                  styles.listPadding,
                  index < filtered.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: colors.border,
                  },
                ]}>
                <AssetRow
                  asset={asset}
                  onPress={() =>
                    router.push({ pathname: '/ativo/[id]', params: { id: String(asset.id) } })
                  }
                />
              </View>
            ))
          )}
        </View>

        <Text style={[styles.hint, { color: colors.textMuted }]}>
          Toque em um ativo para ver detalhes e o histórico de ordens.
        </Text>
      </ScrollView>

      <TabBar active="assets" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  headingText: { flex: 1, gap: 2 },
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  subtitle: { fontFamily: fonts.body, fontSize: 13.5, lineHeight: 20 },
  countBadge: {
    minWidth: 42,
    height: 30,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    marginTop: spacing.xs,
  },
  countText: { fontFamily: fonts.bold, fontSize: 13 },
  listCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
    marginTop: spacing.sm,
  },
  listPadding: { paddingHorizontal: spacing.lg },
  hint: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
