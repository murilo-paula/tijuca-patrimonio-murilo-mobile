import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';
import type { Asset } from '@/data/types';
import { StatusBadge } from './status-badge';

export function AssetRow({ asset, onPress }: { asset: Asset; onPress: () => void }) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${asset.name}, ${asset.code}, ${asset.sector}, ${asset.location}`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={[styles.iconBox, { backgroundColor: colors.brandSoft }]}>
        <Ionicons name="cube-outline" size={19} color={colors.brand} />
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {asset.name}
        </Text>
        <Text style={[styles.meta, { color: colors.textMuted }]} numberOfLines={1}>
          {asset.code} · {asset.sector} · {asset.location}
        </Text>
        <StatusBadge status={asset.status} />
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
    minHeight: 64,
  },
  pressed: { opacity: 0.65 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1, gap: 3, alignItems: 'flex-start' },
  title: { fontFamily: fonts.semibold, fontSize: 14.5 },
  meta: { fontFamily: fonts.body, fontSize: 12.5 },
});
