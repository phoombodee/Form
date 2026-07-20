import type { ReactNode } from "react";
import { ActivityIndicator, Modal, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const cyberPalette = {
    bg: "#050816",
    bgAlt: "#0a1024",
    panel: "rgba(10, 18, 40, 0.72)",
    panelSoft: "rgba(16, 26, 54, 0.62)",
    border: "rgba(110, 247, 255, 0.38)",
    borderStrong: "rgba(255, 70, 196, 0.52)",
    cyan: "#6ef7ff",
    magenta: "#ff46c4",
    green: "#62ffb7",
    text: "#eff7ff",
    textMuted: "#91a1c7",
    textSoft: "#5c6b92",
};

const PARTICLES = [
    { top: "10%", left: "12%", size: 8, color: cyberPalette.cyan, opacity: 0.7 },
    { top: "18%", right: "9%", size: 6, color: cyberPalette.magenta, opacity: 0.8 },
    { top: "32%", left: "78%", size: 10, color: cyberPalette.green, opacity: 0.55 },
    { top: "44%", left: "14%", size: 5, color: cyberPalette.cyan, opacity: 0.6 },
    { top: "58%", right: "15%", size: 12, color: cyberPalette.magenta, opacity: 0.45 },
    { top: "70%", left: "23%", size: 7, color: cyberPalette.green, opacity: 0.6 },
    { top: "82%", right: "27%", size: 9, color: cyberPalette.cyan, opacity: 0.5 },
];

type CyberScreenProps = {
    children: ReactNode;
};

type GlassPanelProps = {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
};

type CyberButtonProps = {
    label: string;
    onPress: () => void;
    variant?: "primary" | "secondary" | "accent";
    style?: StyleProp<ViewStyle>;
};

type CyberDialogProps = {
    visible: boolean;
    title: string;
    message: string;
    actionLabel?: string;
    onClose: () => void;
};

type CyberLoaderProps = {
    visible: boolean;
    message: string;
};

export function CyberScreen({ children }: CyberScreenProps) {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.backdrop}>
                <View style={styles.baseGlowTop} pointerEvents="none" />
                <View style={styles.baseGlowBottom} pointerEvents="none" />
                <View style={styles.gridVerticalA} pointerEvents="none" />
                <View style={styles.gridVerticalB} pointerEvents="none" />
                <View style={styles.gridHorizontalA} pointerEvents="none" />
                <View style={styles.gridHorizontalB} pointerEvents="none" />
                {PARTICLES.map((particle, index) => (
                    <View
                        key={index}
                        pointerEvents="none"
                        style={[
                            styles.particle,
                            {
                                top: particle.top as ViewStyle["top"],
                                left: particle.left as ViewStyle["left"],
                                right: particle.right as ViewStyle["right"],
                                width: particle.size,
                                height: particle.size,
                                backgroundColor: particle.color,
                                opacity: particle.opacity,
                            },
                        ]}
                    />
                ))}
                {children}
            </View>
        </SafeAreaView>
    );
}

export function GlassPanel({ children, style }: GlassPanelProps) {
    return (
        <View style={[styles.glassPanel, style]}>
            <View style={styles.panelShine} pointerEvents="none" />
            <View style={styles.panelEdge} pointerEvents="none" />
            {children}
        </View>
    );
}

export function CyberButton({ label, onPress, variant = "primary", style }: CyberButtonProps) {
    return (
        <Pressable
            style={({ pressed }) => [
                styles.button,
                variant === "secondary" && styles.buttonSecondary,
                variant === "accent" && styles.buttonAccent,
                pressed && styles.buttonPressed,
                style,
            ]}
            onPress={onPress}
        >
            <View style={styles.buttonInner}>
                <Text style={styles.buttonLabel}>{label}</Text>
            </View>
        </Pressable>
    );
}

export function CyberDialog({ visible, title, message, actionLabel = "Close", onClose }: CyberDialogProps) {
    return (
        <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
            <View style={styles.overlay}>
                <GlassPanel style={styles.dialogPanel}>
                    <Text style={styles.dialogTag}>SYSTEM NOTICE</Text>
                    <Text style={styles.dialogTitle}>{title}</Text>
                    <Text style={styles.dialogMessage}>{message}</Text>
                    <CyberButton label={actionLabel} onPress={onClose} style={styles.dialogButton} />
                </GlassPanel>
            </View>
        </Modal>
    );
}

export function CyberLoader({ visible, message }: CyberLoaderProps) {
    return (
        <Modal transparent animationType="fade" visible={visible}>
            <View style={styles.overlay}>
                <GlassPanel style={styles.loaderPanel}>
                    <Text style={styles.dialogTag}>SYNCING</Text>
                    <ActivityIndicator size="large" color={cyberPalette.cyan} />
                    <View style={styles.loaderBarTrack}>
                        <View style={styles.loaderBarFill} />
                    </View>
                    <Text style={styles.loaderMessage}>{message}</Text>
                </GlassPanel>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: cyberPalette.bg,
    },
    backdrop: {
        flex: 1,
        backgroundColor: cyberPalette.bg,
        position: "relative",
    },
    baseGlowTop: {
        position: "absolute",
        top: -80,
        right: -20,
        width: 240,
        height: 240,
        borderRadius: 120,
        backgroundColor: "rgba(110, 247, 255, 0.16)",
        shadowColor: cyberPalette.cyan,
        shadowOpacity: 0.65,
        shadowRadius: 36,
        elevation: 16,
    },
    baseGlowBottom: {
        position: "absolute",
        bottom: -110,
        left: -30,
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: "rgba(255, 70, 196, 0.13)",
        shadowColor: cyberPalette.magenta,
        shadowOpacity: 0.6,
        shadowRadius: 34,
        elevation: 16,
    },
    gridVerticalA: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: "22%",
        width: 1,
        backgroundColor: "rgba(110, 247, 255, 0.08)",
    },
    gridVerticalB: {
        position: "absolute",
        top: 0,
        bottom: 0,
        right: "18%",
        width: 1,
        backgroundColor: "rgba(255, 70, 196, 0.08)",
    },
    gridHorizontalA: {
        position: "absolute",
        top: "26%",
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: "rgba(98, 255, 183, 0.06)",
    },
    gridHorizontalB: {
        position: "absolute",
        top: "72%",
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: "rgba(110, 247, 255, 0.06)",
    },
    particle: {
        position: "absolute",
        borderRadius: 999,
        shadowOpacity: 0.8,
        shadowRadius: 10,
        elevation: 7,
    },
    glassPanel: {
        overflow: "hidden",
        position: "relative",
        borderRadius: 24,
        backgroundColor: cyberPalette.panel,
        borderWidth: 1,
        borderColor: cyberPalette.border,
        shadowColor: cyberPalette.cyan,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.28,
        shadowRadius: 22,
        elevation: 9,
    },
    panelShine: {
        position: "absolute",
        top: -32,
        right: -18,
        width: 140,
        height: 220,
        backgroundColor: "rgba(255,255,255,0.08)",
        transform: [{ rotate: "28deg" }],
    },
    panelEdge: {
        position: "absolute",
        left: 12,
        right: 12,
        top: 0,
        height: 1,
        backgroundColor: "rgba(255,255,255,0.22)",
    },
    button: {
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "rgba(110, 247, 255, 0.5)",
        backgroundColor: "rgba(9, 22, 54, 0.84)",
        shadowColor: cyberPalette.cyan,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.28,
        shadowRadius: 18,
        elevation: 8,
        overflow: "hidden",
    },
    buttonSecondary: {
        borderColor: "rgba(255, 70, 196, 0.48)",
        shadowColor: cyberPalette.magenta,
    },
    buttonAccent: {
        borderColor: "rgba(98, 255, 183, 0.48)",
        shadowColor: cyberPalette.green,
    },
    buttonPressed: {
        opacity: 0.88,
        transform: [{ scale: 0.985 }],
    },
    buttonInner: {
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 16,
        backgroundColor: "rgba(255,255,255,0.04)",
        alignItems: "center",
    },
    buttonLabel: {
        color: cyberPalette.text,
        fontSize: 15,
        fontWeight: "800",
        letterSpacing: 1,
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(1, 5, 16, 0.76)",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    dialogPanel: {
        width: "100%",
        maxWidth: 360,
        paddingHorizontal: 22,
        paddingVertical: 22,
    },
    dialogTag: {
        color: cyberPalette.cyan,
        fontSize: 12,
        fontWeight: "800",
        letterSpacing: 1.6,
        marginBottom: 10,
    },
    dialogTitle: {
        color: cyberPalette.text,
        fontSize: 24,
        fontWeight: "800",
        marginBottom: 10,
    },
    dialogMessage: {
        color: cyberPalette.textMuted,
        fontSize: 14,
        lineHeight: 21,
    },
    dialogButton: {
        marginTop: 18,
    },
    loaderPanel: {
        width: "100%",
        maxWidth: 320,
        paddingHorizontal: 22,
        paddingVertical: 24,
        alignItems: "center",
        gap: 14,
    },
    loaderBarTrack: {
        width: "100%",
        height: 7,
        borderRadius: 999,
        backgroundColor: "rgba(255,255,255,0.08)",
        overflow: "hidden",
        marginTop: 4,
    },
    loaderBarFill: {
        width: "64%",
        height: "100%",
        borderRadius: 999,
        backgroundColor: cyberPalette.cyan,
        shadowColor: cyberPalette.cyan,
        shadowOpacity: 0.8,
        shadowRadius: 14,
    },
    loaderMessage: {
        color: cyberPalette.textMuted,
        fontSize: 14,
        textAlign: "center",
        lineHeight: 20,
    },
});