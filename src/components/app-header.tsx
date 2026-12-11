import type { ReactNode } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BrandLogo } from './brand-logo';
import { useTheme } from '@/theme/theme-provider';
import { fonts, spacing } from '@/theme/tokens';

/** Cabeçalho compacto com a marca e o botão de menu. */
export function AppHeader({
  onMenu,
  right,
}: {
  onMenu?: () => void;
  right?: ReactNode;
}) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.header,
        { backgroundColor: colors.surfaceRaised, borderBottomColor: colors.border },
      ]}>
      <BrandLogo height={28} />

      <View style={styles.actions}>
        {right}
        {onMenu ? (
          <Pressable
            onPress={onMenu}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Abrir menu"
            style={({ pressed }) => [styles.action, pressed && styles.pressed]}>
            <Ionicons name="menu-outline" size={25} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

/** Cabeçalho de telas internas: voltar + título. */
export function BackHeader({
  title,
  onBack,
  right,
}: {
  title?: string;
  onBack: () => void;
  right?: ReactNode;
}) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.header,
        { backgroundColor: colors.surfaceRaised, borderBottomColor: colors.border },
      ]}>
      <View style={styles.backGroup}>
        <Pressable
          onPress={onBack}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}>
          <Ionicons name="arrow-back" size={23} color={colors.text} />
        </Pressable>

        {title ? (
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {title}
          </Text>
        ) : null}
      </View>

      {right ? <View style={styles.actions}>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
  },
  backGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  action: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.6 },
});
