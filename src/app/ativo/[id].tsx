import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackHeader } from '@/components/app-header';
import { EmptyState } from '@/components/empty-state';
import { OrderDetailModal } from '@/components/order-detail-modal';
import { OrderRow } from '@/components/order-row';
import { PrimaryButton } from '@/components/primary-button';
import { StatusBadge } from '@/components/status-badge';
import { useData } from '@/data/data-provider';
import { formatDate } from '@/lib/format';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

export default function AssetDetailScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { assets, getHistory, updateOrderStatus } = useData();
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);

  const assetId = Number(id);
  const asset = assets.find((item) => item.id === assetId);

  const history = useMemo(
    () => (asset ? getHistory(asset.id) : []),
    [asset, getHistory],
  );

  const selectedOrder = history.find((order) => order.id === selectedOrderId) ?? null;

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.page }]}>
      <BackHeader title="Detalhes do ativo" onBack={() => router.back()} />

      {!asset ? (
        <View style={styles.notFound}>
          <EmptyState
            icon="cube-outline"
            title="Ativo não encontrado"
            description="Volte para a lista e selecione um ativo válido."
          />
          <PrimaryButton
            label="Voltar para ativos"
            onPress={() => router.replace('/ativos')}
            style={styles.notFoundButton}
          />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(insets.bottom, spacing.xxl) },
          ]}
          showsVerticalScrollIndicator={false}>
          <View
            style={[
              styles.identityCard,
              { backgroundColor: colors.surfaceRaised, borderColor: colors.border },
            ]}>
            <View style={[styles.iconBox, { backgroundColor: colors.brandSoft }]}>
              <Ionicons name="cube-outline" size={26} color={colors.brand} />
            </View>

            <View style={styles.identityText}>
              <Text style={[styles.name, { color: colors.text }]}>{asset.name}</Text>
              <View style={styles.metaRow}>
                <Text style={[styles.code, { color: colors.textMuted }]}>{asset.code}</Text>
                <View style={[styles.dot, { backgroundColor: colors.textMuted }]} />
                <Text style={[styles.meta, { color: colors.textMuted }]} numberOfLines={1}>
                  {asset.sector} · {asset.location}
                </Text>
              </View>
              <StatusBadge status={asset.status} />
            </View>
          </View>

          <View style={styles.maintenanceRow}>
            <View
              style={[
                styles.maintenanceCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}>
              <Ionicons name="construct-outline" size={18} color={colors.brand} />
              <Text style={[styles.maintenanceLabel, { color: colors.textMuted }]}>
                Última manutenção
              </Text>
              <Text style={[styles.maintenanceValue, { color: colors.text }]}>
                {formatDate(asset.lastMaintenance)}
              </Text>
            </View>

            <View
              style={[
                styles.maintenanceCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}>
              <Ionicons name="calendar-outline" size={18} color={colors.warningText} />
              <Text style={[styles.maintenanceLabel, { color: colors.textMuted }]}>
                Próxima manutenção
              </Text>
              <Text style={[styles.maintenanceValue, { color: colors.text }]}>
                {formatDate(asset.nextMaintenance)}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.surfaceRaised, borderColor: colors.border },
            ]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Informações técnicas
            </Text>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <InfoRow label="Categoria" value={asset.category} />
            <InfoRow label="Marca" value={asset.brand} />
            <InfoRow label="Modelo" value={asset.model} />
            <InfoRow label="Número de série" value={asset.serialNumber} />
            <InfoRow label="Data de compra" value={formatDate(asset.purchaseDate)} />
            <InfoRow label="Garantia" value={formatDate(asset.warrantyDate)} last />
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.surfaceRaised, borderColor: colors.border },
            ]}>
            <View style={styles.historyHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Histórico de ordens
              </Text>
              <View style={[styles.countBadge, { backgroundColor: colors.brandSoft }]}>
                <Text style={[styles.countText, { color: colors.tabActiveText }]}>
                  {history.length}
                </Text>
              </View>
            </View>

            {history.length === 0 ? (
              <EmptyState
                icon="document-text-outline"
                title="Sem ordens registradas"
                description="Este ativo ainda não possui ordens de serviço no histórico."
              />
            ) : (
              history.map((order, index) => (
                <View
                  key={order.id}
                  style={[
                    index < history.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: colors.border,
                    },
                  ]}>
                  <OrderRow order={order} onPress={() => setSelectedOrderId(order.id)} />
                </View>
              ))
            )}
          </View>

          <PrimaryButton
            label="Abrir ordem para este ativo"
            icon="add"
            onPress={() =>
              router.push({
                pathname: '/new-order',
                params: { assetId: String(asset.id) },
              })
            }
          />
        </ScrollView>
      )}

      <OrderDetailModal
        order={selectedOrder}
        onClose={() => setSelectedOrderId(null)}
        onChangeStatus={(orderId, status) => updateOrderStatus(orderId, status)}
      />
    </SafeAreaView>
  );
}

function InfoRow({
  label,
  value,
  last = false,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.infoRow,
        !last && { borderBottomWidth: 1, borderBottomColor: colors.border },
      ]}>
      <Text style={[styles.infoLabel, { color: colors.textMuted }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: colors.text }]} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  notFoundButton: { alignSelf: 'stretch' },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  identityCard: {
    flexDirection: 'row',
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  identityText: { flex: 1, gap: 5, alignItems: 'flex-start' },
  name: {
    fontFamily: fonts.heading,
    fontSize: 19,
    lineHeight: 25,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  code: { fontFamily: fonts.semibold, fontSize: 12.5 },
  dot: { width: 3, height: 3, borderRadius: 2, opacity: 0.6 },
  meta: { fontFamily: fonts.body, fontSize: 12.5, flexShrink: 1 },
  maintenanceRow: { flexDirection: 'row', gap: spacing.sm },
  maintenanceCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.xs,
  },
  maintenanceLabel: { fontFamily: fonts.medium, fontSize: 11.5, lineHeight: 16 },
  maintenanceValue: { fontFamily: fonts.semibold, fontSize: 13.5 },
  card: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  sectionTitle: { fontFamily: fonts.heading, fontSize: 16.5 },
  divider: { height: 1, marginTop: spacing.md },
  infoRow: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
    paddingVertical: spacing.sm,
  },
  infoLabel: { fontFamily: fonts.medium, fontSize: 12.5 },
  infoValue: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    textAlign: 'right',
    flexShrink: 1,
    maxWidth: '62%',
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  countBadge: {
    minWidth: 26,
    height: 24,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  countText: { fontFamily: fonts.bold, fontSize: 12 },
});
