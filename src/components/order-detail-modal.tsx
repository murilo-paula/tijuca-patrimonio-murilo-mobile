import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';
import { formatDate } from '@/lib/format';
import type { OrderStatus, ServiceOrder } from '@/data/types';
import { orderStatusLabels, priorityLabels } from '@/data/types';
import { StatusBadge } from './status-badge';

type Props = {
  order: ServiceOrder | null;
  onClose: () => void;
  onChangeStatus: (id: number, status: OrderStatus) => void;
};

const STATUS_OPTIONS: OrderStatus[] = ['open', 'inProgress', 'concluded'];

export function OrderDetailModal({ order, onClose, onChangeStatus }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Modal
      transparent
      visible={Boolean(order)}
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent>
      <View style={styles.root}>
        <Pressable
          style={[styles.backdrop, { backgroundColor: colors.overlay }]}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Fechar detalhes da ordem"
        />

        {order ? (
          <View
            style={[
              styles.sheet,
              {
                backgroundColor: colors.surfaceRaised,
                borderColor: colors.border,
                paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.md,
              },
            ]}>
            <View style={[styles.handle, { backgroundColor: colors.border }]} />

            <View style={styles.headerRow}>
              <Text style={[styles.code, { color: colors.textMuted }]}>{order.code}</Text>
              <Pressable
                onPress={onClose}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Fechar"
                style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
                <Ionicons name="close" size={22} color={colors.textMuted} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
              <Text style={[styles.title, { color: colors.text }]}>{order.title}</Text>

              <View style={styles.metaRow}>
                <Ionicons name="location-outline" size={15} color={colors.textMuted} />
                <Text style={[styles.meta, { color: colors.textMuted }]}>{order.location}</Text>
              </View>
              <View style={styles.metaRow}>
                <Ionicons name="calendar-outline" size={15} color={colors.textMuted} />
                <Text style={[styles.meta, { color: colors.textMuted }]}>
                  Aberta em {formatDate(order.date)}
                </Text>
              </View>

              <View style={styles.badgeRow}>
                <StatusBadge status={order.status} />
                <View style={[styles.priority, { backgroundColor: colors.surfaceMuted }]}>
                  <Text style={[styles.priorityText, { color: colors.textMuted }]}>
                    Prioridade {priorityLabels[order.priority].toLowerCase()}
                  </Text>
                </View>
              </View>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Text style={[styles.section, { color: colors.text }]}>Descrição</Text>
              <Text style={[styles.description, { color: colors.textMuted }]}>
                {order.description || 'Sem descrição registrada.'}
              </Text>

              <Text style={[styles.section, { color: colors.text }]}>Responsável</Text>
              <Text style={[styles.description, { color: colors.textMuted }]}>{order.responsible}</Text>

              <Text style={[styles.section, { color: colors.text }]}>Alterar status</Text>
              <View style={styles.statusOptions}>
                {STATUS_OPTIONS.map((status) => {
                  const isActive = order.status === status;

                  return (
                    <Pressable
                      key={status}
                      onPress={() => onChangeStatus(order.id, status)}
                      accessibilityRole="button"
                      accessibilityLabel={`Alterar status para ${orderStatusLabels[status]}`}
                      accessibilityState={{ selected: isActive }}
                      aria-selected={isActive}
                      style={({ pressed }) => [
                        styles.statusButton,
                        {
                          backgroundColor: isActive ? colors.brand : colors.surfaceMuted,
                          borderColor: isActive ? colors.brand : colors.border,
                        },
                        pressed && styles.pressed,
                      ]}>
                      <Text
                        style={[
                          styles.statusText,
                          { color: isActive ? colors.onBrand : colors.textMuted },
                        ]}>
                        {orderStatusLabels[status]}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  sheet: {
    maxHeight: '82%',
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  code: { fontFamily: fonts.semibold, fontSize: 12.5, letterSpacing: 0.5 },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginRight: -spacing.md },
  content: { paddingBottom: spacing.sm, gap: spacing.sm },
  title: { fontFamily: fonts.heading, fontSize: 20, lineHeight: 26 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  meta: { fontFamily: fonts.body, fontSize: 13 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xs },
  priority: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 5,
  },
  priorityText: { fontFamily: fonts.medium, fontSize: 11.5 },
  divider: { height: 1, marginVertical: spacing.sm },
  section: { fontFamily: fonts.semibold, fontSize: 14, marginTop: spacing.xs },
  description: { fontFamily: fonts.body, fontSize: 13.5, lineHeight: 20 },
  statusOptions: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  statusButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  statusText: { fontFamily: fonts.semibold, fontSize: 13 },
  pressed: { opacity: 0.7 },
});
