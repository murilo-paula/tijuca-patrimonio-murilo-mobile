import type { ComponentProps } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

// Objeto com as cores principais da interface para manter consistência visual.
const C = {
    page: "#F4F7FB",       // Fundo da área principal da página.
    surface: "#FFFFFF",    // Fundo branco para barra superior e cartão.
    border: "#E2E8F0",     // Cor para bordas subtis.
    text: "#1E293B",       // Cor principal para textos e ícones.
    muted: "#64748B",      // Cor secundária para textos discretos e seta.
    navy: "#1A2B4C",       // Azul-marinho para títulos e destaque da marca.
    teal: "#0FA3B1",       // Azul-esverdeado para o destaque "Tijuca".
    accent: "#F29F05",     // Amarelo/âmbar para o detalhe do emblema.
};

// Tipo auxiliar que reúne todos os nomes válidos de ícones do `Ionicons`.
type IoniconName = ComponentProps<typeof Ionicons>["name"];

// Define o formato de cada item que vai aparecer no menu.
type MenuItem = {
    id: string;                                          // Identificador único de cada opção.
    label: string;                                       // Texto visível para o utilizador.
    icon: IoniconName;                                   // Nome do ícone correspondente.
    action: "orders" | "assets" | "settings" | "logout"; // Identificador da ação ao clicar.
};

// Lista com as quatro opções apresentadas no ecrã de menu.
const MENU_ITEMS: MenuItem[] = [
    { id: "orders", label: "Ordens de serviço", icon: "document-text-outline", action: "orders" },
    { id: "assets", label: "Ativos", icon: "cube-outline", action: "assets" },
    { id: "settings", label: "Configurações", icon: "settings-outline", action: "settings" },
    { id: "logout", label: "Sair", icon: "log-out-outline", action: "logout" },
];

export default function Menu() {
    return (
        <SafeAreaView style={styles.tela}>
            {/* Top */}
            <View style={styles.topo}>
                <View style={styles.marcaLinha}>
                    <View style={styles.logoCubos}>
                        <View style={[styles.cubo, { backgroundColor: C.accent, top: 0, left: 6 }]} />
                        <View style={[styles.cubo, { backgroundColor: C.navy, bottom: 0, left: 0 }]} />
                        <View style={[styles.cubo, { backgroundColor: C.teal, bottom: 0, right: 0 }]} />
                    </View>

                    <Text style={styles.marcaTexto}>
                        <Text style={styles.marcaAzulEscuro}>ativos</Text>
                        <Text style={styles.marcaAzulVerde}>Tijuca</Text>
                    </Text>
                </View>

                <Pressable
                    style={({ pressed }) => [styles.botaoVoltar, pressed && styles.pressionado]}
                    hitSlop={10}
                    onPress={() => {
                        console.log("Clicou em Voltar");
                        Alert.alert("Voltar", "Botão voltar pressionado");
                    }}
                >
                    <Ionicons name="arrow-back" size={23} color={C.muted} />
                </Pressable>
            </View>

            {/* Page */}
            <View style={styles.meio}>
                <View style={styles.cartao}>
                    <Text style={styles.tituloCartao}>Menu de navegação</Text>

                    {MENU_ITEMS.map((item) => (
                        <Pressable
                            key={item.id}
                            style={({ pressed }) => [styles.itemMenu, pressed && styles.pressionado]}
                            onPress={() => {
                                console.log("Clicou em:", item.action);
                                Alert.alert("Navegação", `Selecionaste: ${item.label}`);
                            }}
                        >
                            <Ionicons name={item.icon} size={20} color={C.muted} />
                            <Text style={styles.textoItem}>{item.label}</Text>
                        </Pressable>
                    ))}
                </View>

                <Text style={styles.legendaMeio}>ativosTijuca · Gestão de ativos e manutenção</Text>
            </View>

            {/* Bottom */}
            <View style={styles.base}>
                <Pressable
                    style={({ pressed }) => [styles.aba, pressed && styles.pressionado]}
                    onPress={() => {
                        console.log("Clicou na aba Ordens");
                        Alert.alert("Navegação", "Abrindo Ordens");
                    }}
                >
                    <Ionicons name="document-text-outline" size={20} color={C.muted} />
                    <Text style={styles.textoAba}>Ordens</Text>
                </Pressable>

                <Pressable
                    style={({ pressed }) => [styles.aba, pressed && styles.pressionado]}
                    onPress={() => {
                        console.log("Clicou na aba Ativos");
                        Alert.alert("Navegação", "Abrindo Ativos");
                    }}
                >
                    <Ionicons name="cube-outline" size={20} color={C.muted} />
                    <Text style={styles.textoAba}>Ativos</Text>
                </Pressable>

                <Pressable
                    style={({ pressed }) => [styles.aba, styles.abaAtiva, pressed && styles.pressionado]}
                    onPress={() => console.log("Já estás na aba Menu")}
                >
                    <Ionicons name="menu" size={20} color={C.teal} />
                    <Text style={[styles.textoAba, styles.textoAbaAtiva]}>Menu</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: C.page,
    },
    topo: {
        height: 60,
        backgroundColor: C.surface,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: C.border,
    },
    marcaLinha: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    logoCubos: {
        width: 24,
        height: 22,
        position: "relative",
    },
    cubo: {
        width: 11,
        height: 11,
        borderRadius: 2.5,
        position: "absolute",
    },
    marcaTexto: {
        fontSize: 20,
        letterSpacing: -0.4,
    },
    marcaAzulEscuro: {
        fontWeight: "800",
        color: C.navy,
    },
    marcaAzulVerde: {
        fontWeight: "700",
        color: C.teal,
    },
    botaoVoltar: {
        padding: 6,
    },
    meio: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 22,
    },
    cartao: {
        backgroundColor: C.surface,
        borderRadius: 18,
        padding: 22,
        borderWidth: 1,
        borderColor: C.border,
    },
    tituloCartao: {
        fontSize: 22,
        fontWeight: "800",
        color: C.text,
        marginBottom: 20,
    },
    itemMenu: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        marginBottom: 18,
    },
    textoItem: {
        fontSize: 16,
        fontWeight: "500",
        color: C.text,
    },
    legendaMeio: {
        marginTop: 22,
        textAlign: "center",
        fontSize: 12.5,
        color: C.muted,
    },
    base: {
        height: 65,
        backgroundColor: C.surface,
        borderTopWidth: 1,
        borderTopColor: C.border,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 6,
        gap: 6,
    },
    aba: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 8,
        borderRadius: 12,
        gap: 3,
    },
    abaAtiva: {
        backgroundColor: "#E3F4F6",
    },
    textoAba: {
        fontSize: 12,
        fontWeight: "500",
        color: C.muted,
    },
    textoAbaAtiva: {
        color: C.teal,
        fontWeight: "600",
    },
    pressionado: {
        opacity: 0.6,
    },
});