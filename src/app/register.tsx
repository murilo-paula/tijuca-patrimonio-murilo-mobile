import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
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
import { FormError } from '@/components/form-error';
import { PrimaryButton } from '@/components/primary-button';
import { TextField } from '@/components/text-field';
import { getApiErrorMessage } from '@/lib/api';
import { register } from '@/services/auth';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
};

export default function RegisterScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!success) return;
    const timeout = setTimeout(() => router.replace('/login'), 1800);
    return () => clearTimeout(timeout);
  }, [success]);

  function validate() {
    const next: FieldErrors = {};

    if (!name.trim()) {
      next.name = 'Informe seu nome completo.';
    } else if (name.trim().length < 3) {
      next.name = 'O nome deve ter pelo menos 3 caracteres.';
    }

    if (!email.trim()) {
      next.email = 'Informe seu e-mail.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Informe um e-mail válido.';
    }

    if (!password) {
      next.password = 'Crie uma senha.';
    } else if (password.length < 8) {
      next.password = 'A senha deve ter pelo menos 8 caracteres.';
    }

    if (!confirm) {
      next.confirm = 'Confirme sua senha.';
    } else if (confirm !== password) {
      next.confirm = 'As senhas não são iguais.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleRegister() {
    setFormError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await register(name, email, password);
      setSuccess(true);
    } catch (error) {
      setFormError(
        getApiErrorMessage(error, 'Não foi possível criar sua conta. Tente novamente.'),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.hero }]}>
      <StatusBar style="light" />

      <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.page }} behavior="padding">
        <ScrollView
          style={{ backgroundColor: colors.page }}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <AuthHero compact />

          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.surfaceRaised,
                borderColor: colors.border,
                paddingBottom: Math.max(insets.bottom, spacing.xxl),
              },
            ]}>
            {success ? (
              <View style={styles.successBox} accessibilityLiveRegion="polite">
                <View style={[styles.successIcon, { backgroundColor: colors.successSoft }]}>
                  <Ionicons name="checkmark-circle" size={34} color={colors.successText} />
                </View>
                <Text style={[styles.title, { color: colors.text, textAlign: 'center' }]}>
                  Conta criada
                </Text>
                <Text style={[styles.subtitle, { color: colors.textMuted, textAlign: 'center' }]}>
                  Tudo pronto. Você será levado ao login para entrar.
                </Text>
                <PrimaryButton
                  label="Ir para o login"
                  onPress={() => router.replace('/login')}
                  style={styles.successButton}
                />
              </View>
            ) : (
              <>
                <Text style={[styles.title, { color: colors.text }]}>Criar conta</Text>
                <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                  Cadastre-se para acompanhar ativos e ordens de serviço.
                </Text>

                <View style={styles.form}>
                  <TextField
                    label="Nome completo"
                    placeholder="Ex.: Maria Silva"
                    value={name}
                    onChangeText={(value) => {
                      setName(value);
                      if (errors.name) setErrors((current) => ({ ...current, name: undefined }));
                    }}
                    error={errors.name}
                    autoCapitalize="words"
                    textContentType="name"
                    returnKeyType="next"
                  />

                  <TextField
                    label="E-mail"
                    placeholder="@gmail.com"
                    value={email}
                    onChangeText={(value) => {
                      setEmail(value);
                      if (errors.email) {
                        setErrors((current) => ({ ...current, email: undefined }));
                      }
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
                    placeholder="Mínimo de 8 caracteres"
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
                    textContentType="newPassword"
                    returnKeyType="next"
                  />

                  <TextField
                    label="Confirmar senha"
                    placeholder="Repita a senha"
                    value={confirm}
                    onChangeText={(value) => {
                      setConfirm(value);
                      if (errors.confirm) {
                        setErrors((current) => ({ ...current, confirm: undefined }));
                      }
                    }}
                    error={errors.confirm}
                    secureTextEntry
                    autoCapitalize="none"
                    textContentType="newPassword"
                    returnKeyType="go"
                    onSubmitEditing={handleRegister}
                  />

                  <FormError message={formError} />

                  <PrimaryButton
                    label="Criar conta"
                    onPress={handleRegister}
                    loading={loading}
                    style={styles.button}
                  />
                </View>

                <View style={styles.linkRow}>
                  <Text style={[styles.linkText, { color: colors.textMuted }]}>
                    Já tem conta?
                  </Text>
                  <Pressable
                    onPress={() => router.replace('/login')}
                    hitSlop={8}
                    accessibilityRole="link"
                    accessibilityLabel="Entrar"
                    style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}>
                    <Text style={[styles.link, { color: colors.tabActiveText }]}>Entrar</Text>
                  </Pressable>
                </View>
              </>
            )}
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
    paddingTop: spacing.xxl,
    minHeight: 480,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 27,
    lineHeight: 33,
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
  pressed: { opacity: 0.6 },
  successBox: {
    alignItems: 'center',
    paddingTop: spacing.xxxl,
    gap: spacing.sm,
  },
  successIcon: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  successButton: { alignSelf: 'stretch', marginTop: spacing.xl },
});
