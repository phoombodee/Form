import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CyberButton, CyberScreen, GlassPanel, cyberPalette } from "../components/cyber-ui";

const Count = () => {
    const [count, setCount] = useState(0);

    return (
        <CyberScreen>
            <View style={styles.container}>
                <Text style={styles.eyebrow}>Screen 1</Text>
                <Text style={styles.title}>Counter Nexus</Text>
                <Text style={styles.subtitle}>Precision control with a neon HUD interface and luxury dark glass surfaces.</Text>

                <GlassPanel style={styles.counterCard}>
                    <Text style={styles.counterLabel}>Current Value</Text>
                    <Text style={styles.display}>{count}</Text>
                    <Text style={styles.helperText}>
                        {count === 0 ? "Neutral signal" : count > 0 ? "Ascending pulse" : "Descending pulse"}
                    </Text>
                </GlassPanel>

                <View style={styles.buttonRow}>
                    <CyberButton label="DECREMENT" onPress={() => setCount(count - 1)} variant="secondary" style={styles.button} />
                    <CyberButton label="INCREMENT" onPress={() => setCount(count + 1)} style={styles.button} />
                </View>

                <CyberButton label="RESET COUNTER" onPress={() => setCount(0)} variant="accent" />
            </View>
        </CyberScreen>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 22,
        gap: 18,
    },
    eyebrow: {
        fontSize: 13,
        fontWeight: "700",
        letterSpacing: 2,
        color: cyberPalette.cyan,
        textTransform: "uppercase",
    },
    title: {
        fontSize: 34,
        fontWeight: "800",
        color: cyberPalette.text,
    },
    subtitle: {
        fontSize: 15,
        lineHeight: 22,
        color: cyberPalette.textMuted,
        marginTop: -6,
    },
    counterCard: {
        paddingHorizontal: 24,
        paddingVertical: 28,
    },
    counterLabel: {
        fontSize: 14,
        fontWeight: "700",
        color: cyberPalette.magenta,
        textTransform: "uppercase",
        letterSpacing: 1.3,
    },
    display: {
        fontSize: 64,
        fontWeight: "800",
        color: cyberPalette.text,
        marginTop: 10,
    },
    helperText: {
        fontSize: 15,
        color: cyberPalette.green,
        marginTop: 6,
    },
    buttonRow: {
        flexDirection: "row",
        gap: 12,
    },
    button: {
        flex: 1,
    },
});

export default Count;
