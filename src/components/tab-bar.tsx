import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

export type TabKey = 'orders' | 'assets' | 'menu';

type TabItem = {
  key: TabKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  path: '/orders' | '/ativos' | '/menu';
};

const TABS: TabItem[] = [
  { key: 'orders', label: 'Ordens', icon: 'document-text-outline', path: '/orders' },
  { key: 'assets', label: 'Ativos', icon: 'cube-outline', path: '/ativos' },
  { key: 'menu', label: 'Menu', icon: 'menu-outline', path: '/menu' },
];

export function TabBar({ active }: { active: TabKey }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.surfaceRaised,
          borderTopColor: colors.border,
          paddingBottom: Math.max(insets.bottom, spacing.sm),
        },
      ]}>
      {TABS.map((tab) => {
        const isActive = tab.key === active;

        return (
          <Pressable
            key={tab.key}
            onPress={() => router.replace(tab.path)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            aria-selected={isActive}
            accessibilityLabel={tab.label}
            style={({ pressed }) => [
              styles.tab,
              isActive && { backgroundColor: colors.tabActive },
              pressed && styles.pressed,
            ]}>
            <Ionicons
              name={tab.icon}
              size={22}
              color={isActive ? colors.tabActiveText : colors.textMuted}
            />
            <Text
              style={[
                styles.label,
                { color: isActive ? colors.tabActiveText : colors.textMuted },
                isActive && styles.labelActive,
              ]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.md,
    borderTopWidth: 1,
    gap: spacing.sm,
  },
  tab: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  pressed: { opacity: 0.7 },
  label: { fontFamily: fonts.medium, fontSize: 12 },
  labelActive: { fontFamily: fonts.semibold },
});
