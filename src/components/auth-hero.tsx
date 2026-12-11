import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import { BrandLogo } from './brand-logo';
import { CubePattern } from './cube-pattern';
import { ThemeToggle } from './theme-toggle';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { useTheme } from '@/theme/theme-provider';
import { fonts, spacing } from '@/theme/tokens';

/**
 * Cabeçalho navy das telas de autenticação.
 * A logo tem uma entrada curta e discreta, sem bloquear o formulário.
 */
export function AuthHero({ compact = false }: { compact?: boolean }) {
  const { colors, toggle } = useTheme();
  const reducedMotion = useReducedMotion();
  const [reveal] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (reducedMotion) {
      reveal.setValue(1);
      return;
    }

    reveal.setValue(0);
    const animation = Animated.timing(reveal, {
      toValue: 1,
      duration: 520,
      useNativeDriver: Platform.OS !== 'web',
    });

    animation.start();
    return () => animation.stop();
  }, [reducedMotion, reveal]);

  return (
    <View
      style={[
        styles.hero,
        {
          backgroundColor: colors.hero,
          minHeight: compact ? 200 : 244,
          paddingBottom: spacing.xxxl,
        },
      ]}>
      <CubePattern />

      <View style={styles.topRow}>
        <Animated.View
          style={{
            opacity: reveal,
            transform: [
              {
                translateY: reveal.interpolate({
                  inputRange: [0, 1],
                  outputRange: [10, 0],
                }),
              },
            ],
          }}>
          <BrandLogo variant="white" height={compact ? 36 : 48} />
        </Animated.View>

        <ThemeToggle onPress={toggle} />
      </View>

      <View style={styles.taglineRow}>
        <Ionicons name="cube-outline" size={15} color={colors.heroMuted} />
        <Text style={[styles.tagline, { color: colors.heroMuted }]}>
          Gestão de ativos e manutenção
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: spacing.xl,
  },
  tagline: {
    fontFamily: fonts.medium,
    fontSize: 13.5,
    lineHeight: 19,
  },
});
