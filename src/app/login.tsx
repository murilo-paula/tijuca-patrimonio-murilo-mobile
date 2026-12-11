import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuthHero } from '@/components/auth-hero';
import { BrandLogo } from '@/components/brand-logo';
import { FormError } from '@/components/form-error';
import { PrimaryButton } from '@/components/primary-button';
import { TextField } from '@/components/text-field';
import { getApiErrorMessage } from '@/lib/api';
import { login } from '@/services/auth';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  function validate() {
    const next: { email?: string; password?: string } = {};

    if (!email.trim()) {
      next.email = 'Informe seu e-mail.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Informe um e-mail válido.';
    }

    if (!password) {
      next.password = 'Informe sua senha.';
    } else if (password.length < 6) {
      next.password = 'A senha deve ter pelo menos 6 caracteres.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleLogin() {
    setFormError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login(email, password);
      router.replace('/orders');
    } catch (error) {
      setFormError(
        getApiErrorMessage(error, 'Não foi possível entrar. Verifique seus dados.'),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.hero }]}>
      <StatusBar style="light" />

      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: colors.page }}
        behavior="padding">
        <ScrollView
          style={{ backgroundColor: colors.page }}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <AuthHero />

          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.surfaceRaised,
                borderColor: colors.border,
                paddingBottom: Math.max(insets.bottom, spacing.xxl),
              },
            ]}>
            <View style={styles.cardHandleRow}>
              <View style={[styles.handle, { backgroundColor: colors.border }]} />
            </View>

            <Text style={[styles.title, { color: colors.text }]}>Boas-vindas</Text>
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>
              Entre para acompanhar ativos e ordens de serviço.
            </Text>

            <View style={styles.form}>
              <TextField
                label="E-mail"
                placeholder="@gmail.com"
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
                }}
                error={errors.email}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType="emailAddress"
                returnKeyType="next"
              />

              <TextField
                label="Senha"
                placeholder="Digite sua senha"
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  if (errors.password) {
                    setErrors((current) => ({ ...current, password: undefined }));
                  }
                }}
                error={errors.password}
                secureTextEntry
                autoCapitalize="none"
                textContentType="password"
                returnKeyType="go"
                onSubmitEditing={handleLogin}
              />

              <FormError message={formError} />

              <PrimaryButton
                label="Entrar"
                onPress={handleLogin}
                loading={loading}
                style={styles.button}
              />
            </View>

            <View style={styles.linkRow}>
              <Text style={[styles.linkText, { color: colors.textMuted }]}>
                Ainda não tem conta?
              </Text>
              <Pressable
                onPress={() => router.push('/register')}
                hitSlop={8}
                accessibilityRole="link"
                accessibilityLabel="Criar conta"
                style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}>
                <Text style={[styles.link, { color: colors.tabActiveText }]}>Criar conta</Text>
              </Pressable>
            </View>

            <View style={[styles.footer, { borderTopColor: colors.border }]}>
              <BrandLogo height={26} />
              <Text style={[styles.footerText, { color: colors.textMuted }]}>
                Gestão de ativos e manutenção
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  card: {
    flexGrow: 1,
    marginTop: -28,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    minHeight: 480,
  },
  cardHandleRow: { alignItems: 'center', paddingVertical: spacing.sm },
  handle: { width: 42, height: 4, borderRadius: 2 },
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
  form: { gap: spacing.lg, marginTop: spacing.xl },
  button: { marginTop: spacing.xs },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: spacing.xl,
    minHeight: 44,
  },
  linkText: { fontFamily: fonts.body, fontSize: 13.5 },
  linkButton: { minHeight: 44, justifyContent: 'center' },
  link: { fontFamily: fonts.bold, fontSize: 13.5 },
  footer: {
    marginTop: 'auto',
    paddingTop: spacing.xl,
    borderTopWidth: 1,
    alignItems: 'center',
    gap: 2,
  },
  footerText: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    textAlign: 'center',
  },
  pressed: { opacity: 0.6 },
});
