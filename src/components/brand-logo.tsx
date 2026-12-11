import { Image, StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme/theme-provider';

type BrandLogoProps = {
  /** `auto` escolhe a apresentação conforme o tema. */
  variant?: 'auto' | 'color' | 'white';
  height?: number;
};

const LOGO = require('@/assets/images/brand-cube.png');

/**
 * Logo do tijucaAtivos: os três cubos, conforme o favicon oficial do projeto.
 * Sobre fundos navy/escuros recebe um selo branco para o cubo navy continuar visível.
 */
export function BrandLogo({ variant = 'auto', height = 34 }: BrandLogoProps) {
  const { isDark } = useTheme();
  const needsBackdrop = variant === 'white' || (variant === 'auto' && isDark);
  const tile = Math.round(height * 1.36);

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="tijucaAtivos"
      style={[
        styles.base,
        needsBackdrop && {
          width: tile,
          height: tile,
          borderRadius: tile * 0.26,
          backgroundColor: '#FFFFFF',
        },
      ]}>
      <Image source={LOGO} style={{ width: height, height }} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
