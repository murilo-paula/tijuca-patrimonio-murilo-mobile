import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/theme/theme-provider';

export function ThemeToggle({ onPress, variant = 'onDark' }: { onPress: () => void; variant?: 'onDark' | 'onLight' }) {
  const { colors, isDark } = useTheme();
  const borderColor = variant === 'onDark' ? colors.heroLine : colors.border;

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
      aria-checked={isDark}
      accessibilityLabel={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
      style={({ pressed }) => [
        styles.button,
        { borderColor, backgroundColor: variant === 'onDark' ? colors.heroPill : colors.surfaceMuted },
        pressed && styles.pressed,
      ]}>
      <Ionicons
        name={isDark ? 'sunny-outline' : 'moon-outline'}
        size={20}
        color={variant === 'onDark' ? colors.heroText : colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.65 },
});
