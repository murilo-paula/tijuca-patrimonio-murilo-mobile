import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { useTheme } from '@/theme/theme-provider';
import { radius, spacing } from '@/theme/tokens';

/** Bloco de carregamento com pulsação suave. */
export function SkeletonBlock({ height = 16, width = '100%' }: { height?: number; width?: number | `${number}%` }) {
  const { colors } = useTheme();
  const reducedMotion = useReducedMotion();
  const [opacity] = useState(() => new Animated.Value(0.45));

  useEffect(() => {
    if (reducedMotion) {
      opacity.setValue(0.7);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: Platform.OS !== 'web' }),
        Animated.timing(opacity, { toValue: 0.45, duration: 700, useNativeDriver: Platform.OS !== 'web' }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [opacity, reducedMotion]);

  return (
    <Animated.View
      accessibilityLabel="Carregando"
      style={{
        height,
        width,
        borderRadius: radius.sm,
        backgroundColor: colors.surfaceMuted,
        opacity,
      }}
    />
  );
}

export function SkeletonList({ rows = 3 }: { rows?: number }) {
  return (
    <View style={styles.list}>
      {Array.from({ length: rows }).map((_, index) => (
        <View key={index} style={styles.row}>
          <SkeletonBlock height={40} width={40} />
          <View style={styles.column}>
            <SkeletonBlock height={14} width="70%" />
            <SkeletonBlock height={12} width="45%" />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md, paddingVertical: spacing.md },
  row: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  column: { flex: 1, gap: spacing.sm },
});
