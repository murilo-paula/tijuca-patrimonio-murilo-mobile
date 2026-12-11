import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';
import { formatDate } from '@/lib/format';
import type { ServiceOrder } from '@/data/types';
import { StatusBadge } from './status-badge';

export function OrderRow({ order, onPress }: { order: ServiceOrder; onPress: () => void }) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${order.title}, ${order.code}, ${order.location}`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={[styles.iconBox, { backgroundColor: colors.surfaceMuted }]}>
        <Ionicons name="document-text-outline" size={19} color={colors.brand} />
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {order.title}
        </Text>
        <Text style={[styles.meta, { color: colors.textMuted }]} numberOfLines={1}>
          {order.code} · {order.location}
        </Text>

        <View style={styles.footerRow}>
          <Text style={[styles.date, { color: colors.textMuted }]}>
            {formatDate(order.date)}
          </Text>
          <StatusBadge status={order.status} />
        </View>
      </View>

      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    minHeight: 72,
  },
  pressed: { opacity: 0.65 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1, gap: 2 },
  title: {
    fontFamily: fonts.semibold,
    fontSize: 14.5,
    lineHeight: 20,
  },
  meta: { fontFamily: fonts.body, fontSize: 12.5 },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginTop: 2,
  },
  date: { fontFamily: fonts.body, fontSize: 11.5 },
});
