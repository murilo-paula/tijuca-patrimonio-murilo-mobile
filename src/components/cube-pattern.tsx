import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme/theme-provider';

/**
 * Ilustração geométrica discreta (cubos isométricos em linha).
 * Puramente decorativa: invisible para leitores de tela.
 */
export function CubePattern() {
  const { colors } = useTheme();

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Ionicons
        name="cube-outline"
        size={190}
        color={colors.heroLine}
        style={[styles.cube, styles.cubeA]}
      />
      <Ionicons
        name="cube-outline"
        size={120}
        color={colors.heroLine}
        style={[styles.cube, styles.cubeB]}
      />
      <Ionicons
        name="cube-outline"
        size={90}
        color={colors.heroLine}
        style={[styles.cube, styles.cubeC]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cube: { position: 'absolute' },
  cubeA: { top: -48, right: -36, transform: [{ rotate: '12deg' }] },
  cubeB: { top: 34, right: 74, transform: [{ rotate: '-18deg' }] },
  cubeC: { top: 96, right: -8, transform: [{ rotate: '28deg' }] },
});
