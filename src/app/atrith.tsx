import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { CyberButton, CyberScreen, GlassPanel, cyberPalette } from "../components/cyber-ui";

export default function Arith() {
    const [x, setX] = useState("");
    const [y, setY] = useState("");
    const [result, setResult] = useState("0");

    const firstValue = Number(x || 0);
    const secondValue = Number(y || 0);

    const applyOperation = (operation: "ADD" | "SUB" | "MUL" | "DIV") => {
        if (operation === "DIV" && secondValue === 0) {
            setResult("Cannot divide by zero");
            return;
        }

        const operations = {
            ADD: firstValue + secondValue,
            SUB: firstValue - secondValue,
            MUL: firstValue * secondValue,
            DIV: firstValue / secondValue,
        };

        setResult(String(operations[operation]));
    };

    return (
        <CyberScreen>
            <View style={styles.container}>
                <Text style={styles.eyebrow}>Screen 2</Text>
                <Text style={styles.title}>Arith Matrix</Text>
                <Text style={styles.subtitle}>Execute ADD, SUB, MUL, DIV, then clear the circuit with RESET.</Text>

                <GlassPanel style={styles.resultCard}>
                    <Text style={styles.resultLabel}>Result</Text>
                    <Text style={styles.resultValue}>{result}</Text>
                </GlassPanel>

                <GlassPanel style={styles.inputCard}>
                    <Text style={styles.inputLabel}>First Number</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={x}
                        onChangeText={(text) => setX(text)}
                        placeholder="Enter first number"
                        placeholderTextColor="#7f8c9f"
                    />

                    <Text style={styles.inputLabel}>Second Number</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={y}
                        onChangeText={(text) => setY(text)}
                        placeholder="Enter second number"
                        placeholderTextColor={cyberPalette.textSoft}
                    />
                </GlassPanel>

                <View style={styles.buttonGrid}>
                    <CyberButton label="ADD" onPress={() => applyOperation("ADD")} style={styles.operationButton} />
                    <CyberButton label="SUB" onPress={() => applyOperation("SUB")} variant="secondary" style={styles.operationButton} />
                    <CyberButton label="MUL" onPress={() => applyOperation("MUL")} variant="accent" style={styles.operationButton} />
                    <CyberButton label="DIV" onPress={() => applyOperation("DIV")} style={styles.operationButton} />
                </View>

                <CyberButton
                    label="RESET"
                    variant="secondary"
                    onPress={() => {
                        setResult("0");
                        setX("");
                        setY("");
                    }}
                />
            </View>
        </CyberScreen>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        gap: 16,
    },
    eyebrow: {
        fontSize: 13,
        fontWeight: '700',
        letterSpacing: 2,
        color: cyberPalette.magenta,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 34,
        fontWeight: '800',
        color: cyberPalette.text,
    },
    subtitle: {
        fontSize: 15,
        lineHeight: 22,
        color: cyberPalette.textMuted,
        marginTop: -6,
    },
    resultCard: {
        paddingHorizontal: 20,
        paddingVertical: 22,
    },
    resultLabel: {
        textAlign: 'center',
        fontSize: 15,
        fontWeight: '700',
        color: cyberPalette.cyan,
        textTransform: 'uppercase',
        letterSpacing: 1.2,
    },
    resultValue: {
        fontSize: 30,
        fontWeight: '800',
        color: cyberPalette.text,
        textAlign: 'center',
        marginTop: 10,
    },
    inputCard: {
        padding: 18,
    },
    inputLabel: {
        fontSize: 14,
        color: cyberPalette.green,
        marginBottom: 8,
        marginTop: 4,
        fontWeight: '700',
    },
    input: {
        height: 50,
        borderColor: 'rgba(110, 247, 255, 0.26)',
        borderWidth: 1,
        marginBottom: 15,
        paddingHorizontal: 12,
        borderRadius: 16,
        backgroundColor: 'rgba(5, 14, 34, 0.84)',
        color: cyberPalette.text,
    },
    buttonGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    operationButton: {
        width: '47%',
    },
});
