import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { useTheme } from '@/theme/theme-provider';
import { fonts, spacing } from '@/theme/tokens';

type SwitchRowProps = {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
};

/** Linha de preferência com switch acessível. */
export function SwitchRow({
  label,
  description,
  value,
  onValueChange,
  icon,
  disabled = false,
}: SwitchRowProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.row}>
      {icon ? (
        <View style={[styles.iconBox, { backgroundColor: colors.brandSoft }]}>
          <Ionicons name={icon} size={18} color={colors.brand} />
        </View>
      ) : null}

      <View style={styles.content}>
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
        {description ? (
          <Text style={[styles.description, { color: colors.textMuted }]}>{description}</Text>
        ) : null}
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        accessibilityLabel={label}
        accessibilityHint={description}
        trackColor={{ false: colors.surfaceMuted, true: colors.brand }}
        thumbColor={value ? colors.surfaceRaised : colors.textMuted}
        ios_backgroundColor={colors.surfaceMuted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1, gap: 2 },
  label: { fontFamily: fonts.semibold, fontSize: 14 },
  description: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17 },
});
