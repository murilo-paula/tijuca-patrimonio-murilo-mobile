import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string | null;
  containerStyle?: StyleProp<ViewStyle>;
};

export function TextField({ label, error, secureTextEntry, containerStyle, style, ...rest }: TextFieldProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);

  const isSecure = Boolean(secureTextEntry);
  const borderColor = error ? colors.danger : focused ? colors.brand : colors.border;

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>

      <View
        style={[
          styles.inputWrapper,
          {
            borderColor,
            backgroundColor: colors.surfaceRaised,
          },
        ]}>
        <TextInput
          {...rest}
          style={[
            styles.input,
            { color: colors.text },
            rest.multiline && styles.multiline,
            style,
          ]}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={isSecure ? hidden : false}
          onFocus={(event) => {
            setFocused(true);
            rest.onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            rest.onBlur?.(event);
          }}
          accessibilityLabel={label}
          accessibilityHint={error ?? undefined}
        />

        {isSecure ? (
          <Pressable
            onPress={() => setHidden((current) => !current)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Mostrar senha' : 'Ocultar senha'}
            style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}>
            <Text style={[styles.toggleText, { color: colors.tabActiveText }]}>
              {hidden ? 'Mostrar' : 'Ocultar'}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          style={[styles.error, { color: colors.dangerText }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm - 2 },
  label: { fontFamily: fonts.semibold, fontSize: 14 },
  inputWrapper: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md + 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 15,
    paddingVertical: spacing.md,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
    paddingTop: spacing.md,
  },
  toggle: {
    minHeight: 44,
    justifyContent: 'center',
    paddingLeft: spacing.sm,
  },
  toggleText: { fontFamily: fonts.semibold, fontSize: 13 },
  error: {
    fontFamily: fonts.medium,
    fontSize: 12.5,
    lineHeight: 18,
  },
  pressed: { opacity: 0.6 },
});
