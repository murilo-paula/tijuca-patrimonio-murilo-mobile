import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

export type SelectOption = {
  value: string;
  label: string;
  description?: string;
};

type SelectFieldProps = {
  label: string;
  value: string | null;
  placeholder?: string;
  options: SelectOption[];
  onSelect: (value: string) => void;
  error?: string | null;
  containerStyle?: StyleProp<ViewStyle>;
};

/** Campo de seleção com bottom sheet, otimizado para toque. */
export function SelectField({
  label,
  value,
  placeholder = 'Selecione',
  options,
  onSelect,
  error,
  containerStyle,
}: SelectFieldProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);

  const selected = options.find((option) => option.value === value);

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>

      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected?.label ?? placeholder}`}
        accessibilityHint="Abre a lista de opções"
        style={({ pressed }) => [
          styles.field,
          {
            backgroundColor: colors.surfaceRaised,
            borderColor: error ? colors.danger : colors.border,
          },
          pressed && styles.pressed,
        ]}>
        <Text
          numberOfLines={1}
          style={[
            styles.value,
            { color: selected ? colors.text : colors.textMuted },
          ]}>
          {selected?.label ?? placeholder}
        </Text>
        <Ionicons name="chevron-down" size={18} color={colors.textMuted} />
      </Pressable>

      {error ? (
        <Text accessibilityLiveRegion="polite" style={[styles.error, { color: colors.dangerText }]}>
          {error}
        </Text>
      ) : null}

      <Modal
        transparent
        visible={open}
        animationType="slide"
        onRequestClose={() => setOpen(false)}
        statusBarTranslucent>
        <View style={styles.overlay}>
          <Pressable
            style={[styles.backdrop, { backgroundColor: colors.overlay }]}
            onPress={() => setOpen(false)}
            accessibilityRole="button"
            accessibilityLabel="Fechar seleção"
          />

          <View
            style={[
              styles.sheet,
              {
                backgroundColor: colors.surfaceRaised,
                borderColor: colors.border,
                paddingBottom: Math.max(insets.bottom, spacing.lg),
              },
            ]}>
            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: colors.text }]}>{label}</Text>
              <Pressable
                onPress={() => setOpen(false)}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Fechar"
                style={styles.close}>
                <Ionicons name="close" size={22} color={colors.textMuted} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {options.map((option) => {
                const isActive = option.value === value;

                return (
                  <Pressable
                    key={option.value}
                    onPress={() => {
                      onSelect(option.value);
                      setOpen(false);
                    }}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isActive }}
                    aria-selected={isActive}
                    style={({ pressed }) => [
                      styles.option,
                      { borderBottomColor: colors.border },
                      isActive && { backgroundColor: colors.brandSoft },
                      pressed && styles.pressed,
                    ]}>
                    <View style={styles.optionContent}>
                      <Text style={[styles.optionLabel, { color: colors.text }]}>
                        {option.label}
                      </Text>
                      {option.description ? (
                        <Text style={[styles.optionDescription, { color: colors.textMuted }]}>
                          {option.description}
                        </Text>
                      ) : null}
                    </View>
                    {isActive ? (
                      <Ionicons name="checkmark-circle" size={20} color={colors.brand} />
                    ) : null}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm - 2 },
  label: { fontFamily: fonts.semibold, fontSize: 14 },
  field: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md + 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  value: { flex: 1, fontFamily: fonts.body, fontSize: 15 },
  error: { fontFamily: fonts.medium, fontSize: 12.5, lineHeight: 18 },
  pressed: { opacity: 0.7 },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  sheet: {
    maxHeight: '75%',
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    borderWidth: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  sheetTitle: { fontFamily: fonts.heading, fontSize: 18 },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  option: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderRadius: radius.sm,
  },
  optionContent: { flex: 1, gap: 2 },
  optionLabel: { fontFamily: fonts.semibold, fontSize: 14.5 },
  optionDescription: { fontFamily: fonts.body, fontSize: 12.5 },
});
