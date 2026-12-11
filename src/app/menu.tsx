import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { SwitchRow } from '@/components/switch-row';
import { TabBar } from '@/components/tab-bar';
import { logout } from '@/services/auth';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

type MenuLink = {
  id: string;
  label: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
};

export default function MenuScreen() {
  const { colors, isDark, toggle } = useTheme();

  const links: MenuLink[] = [
    {
      id: 'orders',
      label: 'Ordens de serviço',
      description: 'Acompanhar manutenções da unidade',
      icon: 'document-text-outline',
      onPress: () => router.replace('/orders'),
    },
    {
      id: 'assets',
      label: 'Ativos',
      description: 'Consultar equipamentos e histórico',
      icon: 'cube-outline',
      onPress: () => router.replace('/ativos'),
    },
    {
      id: 'settings',
      label: 'Configurações',
      description: 'Preferências, perfil e privacidade',
      icon: 'settings-outline',
      onPress: () => router.push('/settings'),
    },
  ];

  async function handleLogout() {
    await logout();
    router.replace('/login');
  }

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.page }]}>
      <AppHeader />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: colors.text }]}>Menu</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Navegue pelas áreas do ativosTijuca.
        </Text>

        <View
          style={[
            styles.profileCard,
            { backgroundColor: colors.surfaceRaised, borderColor: colors.border },
          ]}>
          <View style={[styles.avatar, { backgroundColor: colors.brandSoft }]}>
            <Text style={[styles.avatarText, { color: colors.brand }]}>AT</Text>
          </View>

          <View style={styles.profileText}>
            <Text style={[styles.profileName, { color: colors.text }]}>Administrador</Text>
            <Text style={[styles.profileEmail, { color: colors.textMuted }]}>
              admin@tijuca.com
            </Text>
          </View>

          <View style={[styles.roleBadge, { backgroundColor: colors.brandSoft }]}>
            <Text style={[styles.roleText, { color: colors.tabActiveText }]}>Admin</Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Navegação</Text>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.surfaceRaised, borderColor: colors.border },
          ]}>
          {links.map((link, index) => (
            <Pressable
              key={link.id}
              onPress={link.onPress}
              accessibilityRole="button"
              accessibilityLabel={link.label}
              accessibilityHint={link.description}
              style={({ pressed }) => [
                styles.link,
                index < links.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: colors.border,
                },
                pressed && styles.pressed,
              ]}>
              <View style={[styles.linkIcon, { backgroundColor: colors.brandSoft }]}>
                <Ionicons name={link.icon} size={19} color={colors.brand} />
              </View>

              <View style={styles.linkText}>
                <Text style={[styles.linkLabel, { color: colors.text }]}>{link.label}</Text>
                <Text style={[styles.linkDescription, { color: colors.textMuted }]}>
                  {link.description}
                </Text>
              </View>

              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </Pressable>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Aparência</Text>

        <View
          style={[
            styles.card,
            styles.cardPadding,
            { backgroundColor: colors.surfaceRaised, borderColor: colors.border },
          ]}>
          <SwitchRow
            label="Modo escuro"
            description={isDark ? 'Tema escuro ativado' : 'Tema claro ativado'}
            icon={isDark ? 'moon-outline' : 'sunny-outline'}
            value={isDark}
            onValueChange={toggle}
          />
        </View>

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
          ativosTijuca · versão 1.0.0
        </Text>
      </ScrollView>

      <TabBar active="menu" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  subtitle: { fontFamily: fonts.body, fontSize: 13.5, lineHeight: 20 },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.sm,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.bold, fontSize: 16 },
  profileText: { flex: 1, gap: 2 },
  profileName: { fontFamily: fonts.semibold, fontSize: 15 },
  profileEmail: { fontFamily: fonts.body, fontSize: 12.5 },
  roleBadge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 5,
  },
  roleText: { fontFamily: fonts.semibold, fontSize: 11.5 },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: 11.5,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginTop: spacing.sm,
  },
  card: {
    borderWidth: 1,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  cardPadding: { paddingHorizontal: spacing.lg, paddingVertical: spacing.xs },
  link: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  linkIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkText: { flex: 1, gap: 2 },
  linkLabel: { fontFamily: fonts.semibold, fontSize: 14.5 },
  linkDescription: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17 },
  logout: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  logoutText: { fontFamily: fonts.bold, fontSize: 15 },
  footer: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  pressed: { opacity: 0.65 },
});
