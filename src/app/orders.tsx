import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { EmptyState } from '@/components/empty-state';
import { FilterTabs, type FilterOption } from '@/components/filter-tabs';
import { MetricCard } from '@/components/metric-card';
import { OrderDetailModal } from '@/components/order-detail-modal';
import { OrderRow } from '@/components/order-row';
import { PrimaryButton } from '@/components/primary-button';
import { SearchField } from '@/components/search-field';
import { SkeletonList } from '@/components/skeleton';
import { TabBar } from '@/components/tab-bar';
import { useData } from '@/data/data-provider';
import type { OrderStatus } from '@/data/types';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

type OrderFilter = 'all' | Exclude<OrderStatus, 'cancelled'>;

const FILTERS: FilterOption<OrderFilter>[] = [
  { value: 'all', label: 'Todas' },
  { value: 'open', label: 'Abertas' },
  { value: 'inProgress', label: 'Em andamento' },
  { value: 'concluded', label: 'Concluídas' },
];

export default function OrdersScreen() {
  const { colors } = useTheme();
  const { orders, updateOrderStatus } = useData();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<OrderFilter>('all');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timeout);
  }, []);

  const counts = useMemo(
    () => ({
      open: orders.filter((order) => order.status === 'open').length,
      inProgress: orders.filter((order) => order.status === 'inProgress').length,
      concluded: orders.filter((order) => order.status === 'concluded').length,
    }),
    [orders],
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesFilter = filter === 'all' ? true : order.status === filter;
      if (!matchesFilter) return false;
      if (!term) return true;

      return [order.title, order.code, order.assetName, order.location, order.responsible]
        .join(' ')
        .toLowerCase()
        .includes(term);
    });
  }, [orders, filter, search]);

  const selectedOrder = orders.find((order) => order.id === selectedId) ?? null;

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.page }]}>
      <AppHeader onMenu={() => router.replace('/menu')} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { backgroundColor: colors.hero }]}>
          <Text style={[styles.heroKicker, { color: colors.heroMuted }]}>Painel</Text>
          <Text style={[styles.heroTitle, { color: colors.heroText }]}>Ordens de serviço</Text>
          <Text style={[styles.heroText, { color: colors.heroMuted }]}>
            Acompanhe as manutenções da unidade e mantenha a operação em dia.
          </Text>

          <PrimaryButton
            label="Nova ordem"
            icon="add"
            variant="accent"
            onPress={() => router.push('/new-order')}
            style={styles.heroButton}
          />
        </View>

        <View style={styles.overlap}>
          <View style={styles.metrics}>
            <MetricCard
              label="Abertas"
              value={counts.open}
              tone="warning"
              icon="alert-circle-outline"
            />
            <MetricCard
              label="Em andamento"
              value={counts.inProgress}
              tone="info"
              icon="time-outline"
            />
            <MetricCard
              label="Concluídas"
              value={counts.concluded}
              tone="success"
              icon="checkmark-circle-outline"
            />
          </View>

          <SearchField
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar ordem, ativo ou local..."
          />

          <FilterTabs options={FILTERS} value={filter} onChange={setFilter} />

          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Ordens recentes</Text>
            <View style={[styles.countBadge, { backgroundColor: colors.brandSoft }]}>
              <Text style={[styles.countText, { color: colors.tabActiveText }]}>
                {filtered.length}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.listCard,
              { backgroundColor: colors.surfaceRaised, borderColor: colors.border },
            ]}>
            {loading ? (
              <View style={styles.listPadding}>
                <SkeletonList rows={4} />
              </View>
            ) : filtered.length === 0 ? (
              <EmptyState
                icon="document-text-outline"
                title="Nenhuma ordem encontrada"
                description="Ajuste a busca ou o filtro para ver outras ordens de serviço."
              />
            ) : (
              filtered.map((order, index) => (
                <View
                  key={order.id}
                  style={[
                    styles.listPadding,
                    index < filtered.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: colors.border,
                    },
                  ]}>
                  <OrderRow order={order} onPress={() => setSelectedId(order.id)} />
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>

      <TabBar active="orders" />

      <OrderDetailModal
        order={selectedOrder}
        onClose={() => setSelectedId(null)}
        onChangeStatus={(id, status) => updateOrderStatus(id, status)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingBottom: spacing.xxl },
  hero: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: 44,
  },
  heroKicker: {
    fontFamily: fonts.semibold,
    fontSize: 11.5,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  heroTitle: {
    fontFamily: fonts.display,
    fontSize: 27,
    lineHeight: 33,
    letterSpacing: -0.4,
  },
  heroText: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 20,
    marginTop: spacing.sm,
    maxWidth: 310,
  },
  heroButton: { marginTop: spacing.lg },
  overlap: {
    marginTop: -24,
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  metrics: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  sectionTitle: { fontFamily: fonts.heading, fontSize: 16.5 },
  countBadge: {
    minWidth: 26,
    height: 24,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  countText: { fontFamily: fonts.bold, fontSize: 12 },
  listCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  listPadding: { paddingHorizontal: spacing.lg },
});
