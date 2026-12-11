import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';
import type { AssetStatus, OrderStatus } from '@/data/types';
import { assetStatusLabels, orderStatusLabels } from '@/data/types';

type StatusKind = AssetStatus | OrderStatus;

type Tone = 'success' | 'info' | 'warning' | 'danger';

const ORDER_TONE: Record<OrderStatus, Tone> = {
  open: 'warning',
  inProgress: 'info',
  concluded: 'success',
  cancelled: 'danger',
};

const ASSET_TONE: Record<AssetStatus, Tone> = {
  available: 'success',
  inUse: 'info',
  inMaintenance: 'warning',
  discarded: 'danger',
};

const ASSET_ICON: Record<AssetStatus, keyof typeof Ionicons.glyphMap> = {
  available: 'checkmark-circle-outline',
  inUse: 'person-outline',
  inMaintenance: 'construct-outline',
  discarded: 'trash-outline',
};

const ORDER_ICON: Record<OrderStatus, keyof typeof Ionicons.glyphMap> = {
  open: 'alert-circle-outline',
  inProgress: 'time-outline',
  concluded: 'checkmark-circle-outline',
  cancelled: 'close-circle-outline',
};

function isOrderStatus(value: StatusKind): value is OrderStatus {
  return value in ORDER_TONE;
}

export function StatusBadge({ status }: { status: StatusKind }) {
  const { colors } = useTheme();

  const tone: Tone = isOrderStatus(status) ? ORDER_TONE[status] : ASSET_TONE[status];
  const label = isOrderStatus(status) ? orderStatusLabels[status] : assetStatusLabels[status];
  const icon = isOrderStatus(status) ? ORDER_ICON[status] : ASSET_ICON[status];

  const background = colors[`${tone}Soft`];
  const foreground = colors[`${tone}Text`];

  return (
    <View
      accessible
      accessibilityLabel={`Status: ${label}`}
      style={[styles.badge, { backgroundColor: background }]}>
      <Ionicons name={icon} size={13} color={foreground} />
      <Text style={[styles.label, { color: foreground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 11.5,
    lineHeight: 16,
  },
});
