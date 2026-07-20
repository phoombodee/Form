import { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { RadioButton } from "react-native-paper";
import { CyberButton, CyberDialog, CyberLoader, CyberScreen, GlassPanel, cyberPalette } from "../components/cyber-ui";

type FormState = {
    name: string;
    gender: string;
    dept: string;
    comment: string;
    isAgree: boolean;
};

const DEPARTMENTS = [
    { label: "Please Select Department", value: "" },
    { label: "Civil Engineering", value: "CE" },
    { label: "Computer Education", value: "CED" },
    { label: "Electrical Engineering", value: "EE" },
    { label: "Mechanical Engineering", value: "ME" },
];

export default function Form() {
    const [data, setData] = useState<FormState>({
        name: "",
        gender: "",
        dept: "",
        comment: "",
        isAgree: false,
    });
    const [isLoading, setIsLoading] = useState(false);
    const [showDialog, setShowDialog] = useState(false);

    useEffect(() => {
        if (!isLoading) {
            return;
        }

        const timeoutId = setTimeout(() => {
            setIsLoading(false);
            setShowDialog(true);
        }, 1200);

        return () => clearTimeout(timeoutId);
    }, [isLoading]);

    return (
        <CyberScreen>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.eyebrow}>Screen 3</Text>
                <Text style={styles.pageTitle}>CED_Form Nexus</Text>
                <Text style={styles.pageSubtitle}>Luxury digital profile intake with neon glass surfaces.</Text>

                <GlassPanel style={styles.previewCard}>
                    <Text style={styles.previewTitle}>Live Preview</Text>
                    <Text style={styles.previewItem}>Name: {data.name || "-"}</Text>
                    <Text style={styles.previewItem}>Gender: {data.gender || "-"}</Text>
                    <Text style={styles.previewItem}>Department: {data.dept || "-"}</Text>
                    <Text style={styles.previewItem} numberOfLines={2}>
                        Comment: {data.comment || "-"}
                    </Text>
                    <Text style={styles.previewItem}>
                        Agreement: {data.isAgree ? "Accepted" : "Pending"}
                    </Text>
                </GlassPanel>

                <GlassPanel style={styles.formCard}>
                    <Text style={styles.sectionLabel}>Name</Text>
                    <TextInput
                        style={styles.input}
                        value={data.name}
                        onChangeText={(text) => setData({ ...data, name: text })}
                        placeholder="Enter your full name"
                        placeholderTextColor={cyberPalette.textSoft}
                    />

                    <Text style={styles.sectionLabel}>Gender</Text>
                    <RadioButton.Group
                        value={data.gender}
                        onValueChange={(value) => setData({ ...data, gender: value })}
                    >
                        <View style={styles.radioRow}>
                            <View style={styles.radioOption}>
                                <RadioButton value="Male" color={cyberPalette.cyan} uncheckedColor={cyberPalette.textSoft} />
                                <Text style={styles.radioText}>Male</Text>
                            </View>
                            <View style={styles.radioOption}>
                                <RadioButton value="Female" color={cyberPalette.magenta} uncheckedColor={cyberPalette.textSoft} />
                                <Text style={styles.radioText}>Female</Text>
                            </View>
                        </View>
                    </RadioButton.Group>

                    <Text style={styles.sectionLabel}>Department</Text>
                    <Dropdown
                        style={styles.dropdown}
                        containerStyle={styles.dropdownContainer}
                        placeholderStyle={styles.dropdownPlaceholder}
                        selectedTextStyle={styles.dropdownSelectedText}
                        data={DEPARTMENTS}
                        maxHeight={280}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Department"
                        onChange={(item) => setData({ ...data, dept: item.value })}
                        value={data.dept}
                    />

                    <Text style={styles.sectionLabel}>Comment</Text>
                    <TextInput
                        style={styles.comment}
                        multiline
                        textAlignVertical="top"
                        value={data.comment}
                        onChangeText={(text) => setData({ ...data, comment: text })}
                        placeholder="Write your note here"
                        placeholderTextColor={cyberPalette.textSoft}
                    />

                    <View style={styles.switchContainer}>
                        <View>
                            <Text style={styles.switchTitle}>Confirm Terms</Text>
                            <Text style={styles.switchHint}>I agree to submit this information.</Text>
                        </View>
                        <Switch
                            trackColor={{ true: "rgba(98, 255, 183, 0.5)", false: "rgba(255,255,255,0.12)" }}
                            thumbColor={data.isAgree ? cyberPalette.green : cyberPalette.text}
                            value={data.isAgree}
                            onValueChange={(value) => setData({ ...data, isAgree: value })}
                        />
                    </View>

                    <CyberButton label="SAVE DRAFT" onPress={() => setIsLoading(true)} />
                </GlassPanel>
            </ScrollView>

            <CyberLoader visible={isLoading} message="Encrypting profile data and syncing to the CED digital grid..." />
            <CyberDialog
                visible={showDialog}
                title="Draft Saved"
                message="Your CED_Form snapshot has been archived in the neon data vault successfully."
                actionLabel="ACKNOWLEDGE"
                onClose={() => setShowDialog(false)}
            />
        </CyberScreen>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 36,
        alignItems: "center",
    },
    eyebrow: {
        width: "100%",
        maxWidth: 760,
        fontSize: 13,
        fontWeight: "700",
        letterSpacing: 2,
        color: cyberPalette.green,
        textTransform: "uppercase",
    },
    pageTitle: {
        width: "100%",
        maxWidth: 760,
        fontSize: 34,
        letterSpacing: 0.6,
        color: cyberPalette.text,
        fontWeight: "800",
    },
    pageSubtitle: {
        width: "100%",
        maxWidth: 760,
        fontSize: 15,
        color: cyberPalette.textMuted,
        marginTop: 4,
        marginBottom: 14,
    },
    previewCard: {
        width: "100%",
        maxWidth: 760,
        paddingHorizontal: 18,
        paddingVertical: 16,
        marginBottom: 14,
    },
    previewTitle: {
        color: cyberPalette.cyan,
        fontWeight: "700",
        fontSize: 16,
        marginBottom: 8,
    },
    previewItem: {
        color: cyberPalette.text,
        fontSize: 14,
        marginBottom: 4,
    },
    formCard: {
        width: "100%",
        maxWidth: 760,
        paddingHorizontal: 18,
        paddingVertical: 18,
    },
    sectionLabel: {
        fontSize: 14,
        color: cyberPalette.green,
        marginBottom: 8,
        marginTop: 8,
        fontWeight: "700",
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: "rgba(110, 247, 255, 0.22)",
        paddingHorizontal: 14,
        borderRadius: 16,
        backgroundColor: "rgba(5, 14, 34, 0.84)",
        color: cyberPalette.text,
    },
    radioRow: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 8,
    },
    radioOption: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(7, 16, 38, 0.76)",
        paddingRight: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "rgba(255, 70, 196, 0.22)",
    },
    radioText: {
        color: cyberPalette.text,
        fontWeight: "600",
    },
    dropdown: {
        height: 52,
        borderWidth: 1,
        borderColor: "rgba(110, 247, 255, 0.22)",
        borderRadius: 16,
        paddingHorizontal: 14,
        backgroundColor: "rgba(5, 14, 34, 0.84)",
    },
    dropdownContainer: {
        borderRadius: 16,
        borderColor: "rgba(110, 247, 255, 0.22)",
        overflow: "hidden",
        backgroundColor: "rgba(7, 16, 38, 0.98)",
    },
    dropdownPlaceholder: {
        color: cyberPalette.textSoft,
    },
    dropdownSelectedText: {
        color: cyberPalette.text,
    },
    comment: {
        height: 116,
        borderWidth: 1,
        borderColor: "rgba(110, 247, 255, 0.22)",
        marginBottom: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderRadius: 16,
        backgroundColor: "rgba(5, 14, 34, 0.84)",
        color: cyberPalette.text,
    },
    switchContainer: {
        marginTop: 8,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "rgba(7, 16, 38, 0.76)",
        borderRadius: 16,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: "rgba(98, 255, 183, 0.22)",
    },
    switchTitle: {
        color: cyberPalette.text,
        fontWeight: "700",
    },
    switchHint: {
        color: cyberPalette.textMuted,
        fontSize: 12,
        marginTop: 2,
    },
});

