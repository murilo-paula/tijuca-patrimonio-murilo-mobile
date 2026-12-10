import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { login } from '@/services/auth';
import { getApiErrorMessage } from '@/lib/api';

const C = {
  page: '#F4F7FB',
  surface: '#FFFFFF',
  border: '#E2E8F0',
  text: '#1E293B',
  muted: '#64748B',
  navy: '#1A2B4C',
  teal: '#0FA3B1',
  accent: '#F29F05',
  danger: '#DC2626',
  white: '#FFFFFF',
};

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin() {
    setError('');

    if (!email.trim() || !password) {
      setError('Informe e-mail e senha.');
      return;
    }

    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      router.replace('/assets');
    } catch (err) {
      setError(getApiErrorMessage(err, 'E-mail ou senha inválidos.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.container}>
          <View style={styles.brand}>
            <View style={styles.dots}>
              <View style={[styles.dot, { backgroundColor: C.accent }]} />
              <View style={[styles.dot, { backgroundColor: C.teal }]} />
            </View>
            <Text style={styles.logo}>
              ativos<Text style={{ color: C.teal }}>Tijuca</Text>
            </Text>
            <Text style={styles.subtitle}>Gestão de ativos e manutenção</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>Entrar</Text>

            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="seu@email.com"
              placeholderTextColor={C.muted}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              textContentType="emailAddress"
            />

            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Sua senha"
              placeholderTextColor={C.muted}
              secureTextEntry
              textContentType="password"
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
                loading && styles.buttonDisabled,
              ]}
              onPress={handleLogin}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator color={C.white} />
              ) : (
                <Text style={styles.buttonText}>Entrar</Text>
              )}
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.page },
  flex: { flex: 1 },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  brand: { alignItems: 'center', marginBottom: 32 },
  dots: { flexDirection: 'row', gap: 6, marginBottom: 8 },
  dot: { width: 10, height: 10, borderRadius: 3 },
  logo: { fontSize: 32, fontWeight: '700', color: C.navy },
  subtitle: { marginTop: 6, fontSize: 14, color: C.muted },
  card: {
    backgroundColor: C.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    padding: 20,
    gap: 8,
  },
  title: { fontSize: 22, fontWeight: '700', color: C.navy, marginBottom: 8 },
  label: { fontSize: 14, fontWeight: '600', color: C.text, marginTop: 4 },
  input: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: C.text,
    backgroundColor: C.surface,
  },
  error: { color: C.danger, fontSize: 13, marginTop: 4 },
  button: {
    marginTop: 12,
    backgroundColor: C.navy,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonPressed: { opacity: 0.85 },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: C.white, fontSize: 16, fontWeight: '700' },
});