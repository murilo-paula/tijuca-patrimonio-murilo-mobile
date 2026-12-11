import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

type Tone = 'warning' | 'info' | 'success';

type MetricCardProps = {
  label: string;
  value: number;
  tone: Tone;
  icon: keyof typeof Ionicons.glyphMap;
};

export function MetricCard({ label, value, tone, icon }: MetricCardProps) {
  const { colors } = useTheme();

  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={[styles.iconBox, { backgroundColor: colors[`${tone}Soft`] }]}>
        <Ionicons name={icon} size={18} color={colors[`${tone}Text`]} />
      </View>
      <Text style={[styles.label, { color: colors.textMuted }]} numberOfLines={2}>
        {label}
      </Text>
      <Text style={[styles.value, { color: colors.text }]}>
        {String(value).padStart(2, '0')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    minHeight: 108,
    justifyContent: 'space-between',
  },
  iconBox: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    minHeight: 32,
  },
  value: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 30,
  },
});
