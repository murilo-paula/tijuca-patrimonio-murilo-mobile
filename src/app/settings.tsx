import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackHeader } from '@/components/app-header';
import { BrandLogo } from '@/components/brand-logo';
import { SwitchRow } from '@/components/switch-row';
import { logout } from '@/services/auth';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';
import type { ThemeMode } from '@/theme/tokens';

export default function SettingsScreen() {
  const { colors, mode, setMode } = useTheme();
  const insets = useSafeAreaInsets();

  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  async function handleLogout() {
    await logout();
    router.replace('/login');
  }

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.page }]}>
      <BackHeader title="Configurações" onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, spacing.xxl) },
        ]}
        showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: colors.text }]}>Configurações</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Ajuste a aparência, o perfil e as preferências do aplicativo.
        </Text>

        <Section title="Aparência">
          <View style={styles.themeRow} accessibilityRole="radiogroup">
            <ThemeOption
              icon="sunny-outline"
              label="Claro"
              value="light"
              current={mode}
              onSelect={setMode}
            />
            <ThemeOption
              icon="moon-outline"
              label="Escuro"
              value="dark"
              current={mode}
              onSelect={setMode}
            />
          </View>

          <Text style={[styles.helper, { color: colors.textMuted }]}>
            O tema escolhido é aplicado em todas as telas.
          </Text>
        </Section>

        <Section title="Perfil">
          <InfoRow icon="person-outline" label="Nome" value="Administrador" />
          <InfoRow icon="mail-outline" label="E-mail" value="admin@tijuca.com" />
          <InfoRow icon="shield-outline" label="Perfil de acesso" value="Admin" last />
        </Section>

        <Section title="Unidade de trabalho">
          <View style={styles.unitRow}>
            <View style={[styles.unitIcon, { backgroundColor: colors.brandSoft }]}>
              <Ionicons name="business-outline" size={20} color={colors.brand} />
            </View>
            <View style={styles.unitText}>
              <Text style={[styles.rowLabel, { color: colors.text }]}>Unidade Tijuca</Text>
              <Text style={[styles.rowDescription, { color: colors.textMuted }]}>
                Unidade padrão para novos atendimentos
              </Text>
            </View>
            <View style={[styles.unitBadge, { backgroundColor: colors.brandSoft }]}>
              <Text style={[styles.unitBadgeText, { color: colors.tabActiveText }]}>Ativa</Text>
            </View>
          </View>
        </Section>

        <Section title="Notificações">
          <SwitchRow
            label="Notificações push"
            description="Novas ordens e mudanças de status"
            icon="notifications-outline"
            value={pushEnabled}
            onValueChange={setPushEnabled}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SwitchRow
            label="Resumo por e-mail"
            description="Receba um resumo diário das ordens"
            icon="mail-unread-outline"
            value={emailEnabled}
            onValueChange={setEmailEnabled}
          />
        </Section>

        <Section title="Privacidade">
          <SwitchRow
            label="Compartilhar dados de uso"
            description="Ajuda a melhorar a experiência do aplicativo"
            icon="analytics-outline"
            value={analytics}
            onValueChange={setAnalytics}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Política de privacidade"
            style={({ pressed }) => [styles.navRow, pressed && styles.pressed]}>
            <View style={[styles.rowIcon, { backgroundColor: colors.surfaceMuted }]}>
              <Ionicons name="document-lock-outline" size={19} color={colors.textMuted} />
            </View>
            <Text style={[styles.rowLabel, styles.flex, { color: colors.text }]}>
              Política de privacidade
            </Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </Pressable>
        </Section>

        <Section title="Sobre o sistema">
          <View style={styles.about}>
            <BrandLogo height={28} />
            <Text style={[styles.aboutText, { color: colors.textMuted }]}>
              Gestão de ativos e manutenção para a Unidade Tijuca.
            </Text>
            <View style={[styles.versionBadge, { backgroundColor: colors.surfaceMuted }]}>
              <Text style={[styles.versionText, { color: colors.textMuted }]}>
                Versão 1.0.0
              </Text>
            </View>
          </View>
        </Section>

        <Pressable
          onPress={handleLogout}
          accessibilityRole="button"
          accessibilityLabel="Sair da conta"
          style={({ pressed }) => [
            styles.logout,
            { backgroundColor: colors.dangerSoft, borderColor: colors.danger },
            pressed && styles.pressed,
          ]}>
          <Ionicons name="log-out-outline" size={20} color={colors.dangerText} />
          <Text style={[styles.logoutText, { color: colors.dangerText }]}>Sair</Text>
        </Pressable>

        <Text style={[styles.footer, { color: colors.textMuted }]}>
          ativosTijuca · Gestão de ativos e manutenção
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const { colors } = useTheme();

  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>{title}</Text>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surfaceRaised, borderColor: colors.border },
        ]}>
        {children}
      </View>
    </View>
  );
}

function ThemeOption({
  icon,
  label,
  value,
  current,
  onSelect,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: ThemeMode;
  current: ThemeMode;
  onSelect: (mode: ThemeMode) => void;
}) {
  const { colors } = useTheme();
  const isActive = current === value;

  return (
    <Pressable
      onPress={() => onSelect(value)}
      accessibilityRole="radio"
      accessibilityState={{ selected: isActive }}
      aria-checked={isActive}
      accessibilityLabel={`Tema ${label.toLowerCase()}`}
      style={({ pressed }) => [
        styles.themeOption,
        {
          backgroundColor: isActive ? colors.brandSoft : colors.surfaceRaised,
          borderColor: isActive ? colors.brand : colors.border,
        },
        pressed && styles.pressed,
      ]}>
      <Ionicons
        name={icon}
        size={22}
        color={isActive ? colors.brand : colors.textMuted}
      />
      <Text
        style={[
          styles.themeLabel,
          { color: isActive ? colors.tabActiveText : colors.textMuted },
        ]}>
        {label}
      </Text>
      {isActive ? (
        <Ionicons name="checkmark-circle" size={17} color={colors.brand} />
      ) : null}
    </Pressable>
  );
}

function InfoRow({
  icon,
  label,
  value,
  last = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  last?: boolean;
}) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.navRow,
        !last && { borderBottomWidth: 1, borderBottomColor: colors.border },
      ]}>
      <View style={[styles.rowIcon, { backgroundColor: colors.surfaceMuted }]}>
        <Ionicons name={icon} size={19} color={colors.textMuted} />
      </View>
      <Text style={[styles.rowLabel, styles.flex, { color: colors.text }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: colors.textMuted }]} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 27,
    lineHeight: 33,
    letterSpacing: -0.4,
  },
  subtitle: { fontFamily: fonts.body, fontSize: 13.5, lineHeight: 20 },
  section: { gap: spacing.sm },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: 11.5,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  card: {
    borderWidth: 1,
    borderRadius: radius.lg,
    overflow: 'hidden',
    paddingHorizontal: spacing.lg,
  },
  themeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  themeOption: {
    flex: 1,
    minHeight: 62,
    borderWidth: 1,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
  },
  themeLabel: { fontFamily: fonts.semibold, fontSize: 13 },
  helper: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 17,
    paddingBottom: spacing.md,
  },
  navRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  rowIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: { fontFamily: fonts.medium, fontSize: 13.5 },
  rowValue: {
    fontFamily: fonts.semibold,
    fontSize: 12.5,
    maxWidth: '48%',
    textAlign: 'right',
  },
  rowDescription: { fontFamily: fonts.body, fontSize: 11.5 },
  flex: { flex: 1 },
  divider: { height: 1 },
  unitRow: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  unitIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitText: { flex: 1, gap: 2 },
  unitBadge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
  },
  unitBadgeText: { fontFamily: fonts.semibold, fontSize: 11 },
  about: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
  },
  aboutText: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    maxWidth: 260,
  },
  versionBadge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
  },
  versionText: { fontFamily: fonts.medium, fontSize: 11 },
  logout: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  logoutText: { fontFamily: fonts.bold, fontSize: 15 },
  footer: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    textAlign: 'center',
  },
  pressed: { opacity: 0.65 },
});
