import { Link } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const C = {
  page: '#F4F7FB',
  surface: '#FFFFFF',
  surfaceMuted: '#F8FAFC',
  border: '#E2E8F0',
  text: '#1E293B',
  muted: '#64748B',
  navy: '#1A2B4C',
  teal: '#0FA3B1',
  accent: '#F29F05',
  iconBg: '#E6F4FE',
};

// O mesmo formato que a API devolve em GET /assets/all
type AssetStatus = 'available' | 'inUse' | 'inMaintenance' | 'discarded';

type Asset = {
  id: number;
  description: string;
  currentSector: string | null;
  location: string | null;
  assetStatus: AssetStatus;
};

const STATUS_LABEL: Record<AssetStatus, string> = {
  available: 'Disponível',
  inUse: 'Em uso',
  inMaintenance: 'Em manutenção',
  discarded: 'Descartado',
};

// 🧪 Dados falsos (a API entra na próxima etapa)
const MOCK_ASSETS: Asset[] = [
  {
    id: 1,
    description: 'Ar-condicionado Split',
    currentSector: 'Bloco A',
    location: 'Sala 204',
    assetStatus: 'inUse',
  },
  {
    id: 2,
    description: 'Quadro elétrico',
    currentSector: 'Bloco B',
    location: 'Térreo',
    assetStatus: 'available',
  },
  {
    id: 3,
    description: 'Elevador social',
    currentSector: 'Bloco A',
    location: 'Hall',
    assetStatus: 'inMaintenance',
  },
  {
    id: 4,
    description: 'Bebedouro industrial',
    currentSector: 'Bloco C',
    location: 'Copa',
    assetStatus: 'available',
  },
  {
    id: 5,
    description: 'Notebook Dell',
    currentSector: 'Bloco B',
    location: 'TI',
    assetStatus: 'inUse',
  },
];

export default function AtivosScreen() {
  const [search, setSearch] = useState('');

  const visibleAssets = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return MOCK_ASSETS;

    return MOCK_ASSETS.filter((asset) =>
      `${asset.description} ${asset.currentSector ?? ''} ${asset.location ?? ''}`
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.topBar}>
        <View style={styles.logoRow}>
          <View style={[styles.logoDot, { backgroundColor: C.accent }]} />
          <View style={[styles.logoDot, { backgroundColor: C.teal }]} />
          <Text style={styles.logo}>
            Ativos<Text style={styles.logoHighlight}>Tijuca</Text>
          </Text>
        </View>

        <Link href={"/menu"}>Menu</Link>

        <Pressable hitSlop={12} style={styles.menuButton}>
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
      </View>

      <View style={styles.body}>
        <FlatList
          data={visibleAssets}
          keyExtractor={(item) => String(item.id)}
          keyboardShouldPersistTaps="handled"
          style={styles.card}
          contentContainerStyle={styles.cardContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListHeaderComponent={
            <View style={styles.headerContent}>
              <Text style={styles.title}>Ativos</Text>
              <Text style={styles.subtitle}>Equipamentos da Unidade Tijuca.</Text>

              <View style={styles.searchBox}>
                <Text style={styles.searchIcon}>🔍</Text>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Buscar ativo..."
                  placeholderTextColor={C.muted}
                  value={search}
                  onChangeText={setSearch}
                  autoCorrect={false}
                />
              </View>
            </View>
          }
          ListEmptyComponent={
            <Text style={styles.empty}>Nenhum ativo encontrado.</Text>
          }
          ListFooterComponent={
            <Text style={styles.footer}>
              {visibleAssets.length}{' '}
              {visibleAssets.length === 1 ? 'ativo exibido' : 'ativos exibidos'}
            </Text>
          }
          renderItem={({ item }) => {
            const meta = [
              item.currentSector,
              item.location,
              STATUS_LABEL[item.assetStatus],
            ]
              .filter(Boolean)
              .join(' • ');

            return (
              <Pressable
                style={({ pressed }) => [
                  styles.row,
                  pressed && styles.rowPressed,
                ]}
              >
                <View style={styles.rowIcon}>
                  <Text style={styles.rowIconText}>📦</Text>
                </View>
                <View style={styles.rowText}>
                  <Text style={styles.rowTitle}>{item.description}</Text>
                  {meta ? <Text style={styles.rowSubtitle}>{meta}</Text> : null}
                </View>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.surface },
  body: { flex: 1, backgroundColor: C.page, paddingHorizontal: 16, paddingBottom: 12 },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: C.surface,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  logoDot: { width: 10, height: 10, borderRadius: 3 },
  logo: { fontSize: 20, fontWeight: '700', color: C.navy },
  logoHighlight: { color: C.teal },
  menuButton: { padding: 4 },
  menuIcon: { fontSize: 22, color: C.muted },

  card: {
    flex: 1,
    marginTop: 16,
    backgroundColor: C.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
  },
  cardContent: { padding: 16, paddingBottom: 24 },

  headerContent: { marginBottom: 4 },
  title: { fontSize: 26, fontWeight: '700', color: C.navy },
  subtitle: { fontSize: 13, color: C.muted, marginTop: 4, marginBottom: 16 },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.surfaceMuted,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  searchIcon: { fontSize: 14 },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 15, color: C.text },

  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  rowPressed: { opacity: 0.6 },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: C.iconBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowIconText: { fontSize: 18 },
  rowText: { flex: 1 },
  rowTitle: { fontSize: 15, fontWeight: '600', color: C.text },
  rowSubtitle: { fontSize: 13, color: C.muted, marginTop: 2 },
  chevron: { fontSize: 22, color: C.muted },

  separator: { height: 1, backgroundColor: C.border },
  empty: { textAlign: 'center', color: C.muted, paddingVertical: 24 },
  footer: { textAlign: 'center', color: C.muted, fontSize: 12, marginTop: 12 },
});