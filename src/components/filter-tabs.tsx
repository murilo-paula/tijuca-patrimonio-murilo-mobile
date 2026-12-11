import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

export type FilterOption<T extends string> = {
  value: T;
  label: string;
};

type FilterTabsProps<T extends string> = {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

export function FilterTabs<T extends string>({ options, value, onChange }: FilterTabsProps<T>) {
  const { colors } = useTheme();

  return (
    <View style={styles.content} accessibilityRole="tablist">
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            aria-selected={isActive}
            accessibilityLabel={option.label}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: isActive ? colors.brandSoft : 'transparent',
              },
              pressed && styles.pressed,
            ]}>
            <Text
              style={[
                styles.label,
                { color: isActive ? colors.tabActiveText : colors.textMuted },
                isActive && styles.labelActive,
              ]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm - 2,
    paddingVertical: spacing.sm,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: spacing.sm + 2,
    borderRadius: radius.pill,
    justifyContent: 'center',
  },
  label: { fontFamily: fonts.medium, fontSize: 13 },
  labelActive: { fontFamily: fonts.semibold },
  pressed: { opacity: 0.7 },
});
