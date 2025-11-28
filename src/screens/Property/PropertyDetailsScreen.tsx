import React from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Platform,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function PropertyDetailsScreen() {
    const route = useRoute<any>();
    const navigation = useNavigation<any>();
    const property = route.params?.property;

    if (!property) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Property not found</Text>
            </View>
        );
    }

    const formatCurrency = (amount: number | null) => {
        if (!amount) return "Not set";
        return `₹${amount.toLocaleString("en-IN")}`;
    };

    const formatPropertyType = (type: string) => {
        if (!type) return "N/A";
        return type
            .replace(/_/g, " ")
            .toLowerCase()
            .split(" ")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        return date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const getPreferenceColor = (preference: string) => {
        switch (preference) {
            case "FAMILY":
                return { bg: "#DBEAFE", text: "#1E40AF" };
            case "BACHELORS":
                return { bg: "#FEF3C7", text: "#92400E" };
            case "FEMALE":
                return { bg: "#FCE7F3", text: "#9F1239" };
            case "COMPANY":
                return { bg: "#D1FAE5", text: "#065F46" };
            default:
                return { bg: "#F3F4F6", text: "#374151" };
        }
    };

    const preferenceColors = getPreferenceColor(property.preference);

    return (
        <View style={styles.wrapper}>
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Property Header */}
                <View style={styles.headerCard}>
                    <View style={styles.imagePlaceholder}>
                        <Text style={styles.imagePlaceholderIcon}>🏠</Text>
                    </View>
                    <Text style={styles.propertyName}>{property.name}</Text>
                    <Text style={styles.propertyAddress}>📍 {property.address}</Text>
                </View>

                {/* Rent Information */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Rent Information</Text>
                    <View style={styles.card}>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Monthly Rent</Text>
                            <Text style={styles.infoValuePrimary}>
                                {formatCurrency(property.monthly_rent)}
                            </Text>
                        </View>

                        {property.due_date && (
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>Due Date</Text>
                                <Text style={styles.infoValue}>
                                    {property.due_date}
                                    {property.due_date === 1
                                        ? "st"
                                        : property.due_date === 2
                                            ? "nd"
                                            : property.due_date === 3
                                                ? "rd"
                                                : "th"}{" "}
                                    of every month
                                </Text>
                            </View>
                        )}

                        {property.deposit_amount && (
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>Security Deposit</Text>
                                <Text style={styles.infoValue}>
                                    {formatCurrency(property.deposit_amount)}
                                </Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Property Details */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Property Details</Text>
                    <View style={styles.card}>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Property Type</Text>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>
                                    {formatPropertyType(property.type_of_property)}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Tenant Preference</Text>
                            <View
                                style={[
                                    styles.preferenceBadge,
                                    { backgroundColor: preferenceColors.bg },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.preferenceBadgeText,
                                        { color: preferenceColors.text },
                                    ]}
                                >
                                    {property.preference}
                                </Text>
                            </View>
                        </View>

                        {property.flat_number && (
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>Flat Number</Text>
                                <Text style={styles.infoValue}>{property.flat_number}</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Utilities & Charges */}
                {(property.maintenance_amount ||
                    property.electricity_bill ||
                    property.wifi_bill ||
                    property.other_utility_amount) && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Utilities & Charges</Text>
                            <View style={styles.card}>
                                {property.maintenance_amount && (
                                    <View style={styles.infoRow}>
                                        <Text style={styles.infoLabel}>🔧 Maintenance</Text>
                                        <Text style={styles.infoValue}>
                                            {formatCurrency(property.maintenance_amount)}
                                        </Text>
                                    </View>
                                )}

                                {property.electricity_bill && (
                                    <View style={styles.infoRow}>
                                        <Text style={styles.infoLabel}>⚡ Electricity</Text>
                                        <Text style={styles.infoValue}>
                                            {formatCurrency(property.electricity_bill)}
                                        </Text>
                                    </View>
                                )}

                                {property.wifi_bill && (
                                    <View style={styles.infoRow}>
                                        <Text style={styles.infoLabel}>📶 WiFi</Text>
                                        <Text style={styles.infoValue}>
                                            {formatCurrency(property.wifi_bill)}
                                        </Text>
                                    </View>
                                )}

                                {property.other_utility_amount && (
                                    <View style={styles.infoRow}>
                                        <Text style={styles.infoLabel}>💡 Other Utilities</Text>
                                        <Text style={styles.infoValue}>
                                            {formatCurrency(property.other_utility_amount)}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    )}

                {/* Notes */}
                {property.notes && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Notes</Text>
                        <View style={styles.card}>
                            <Text style={styles.notesText}>{property.notes}</Text>
                        </View>
                    </View>
                )}

                {/* Metadata */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Additional Information</Text>
                    <View style={styles.card}>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Created On</Text>
                            <Text style={styles.infoValue}>
                                {formatDate(property.created_at)}
                            </Text>
                        </View>

                        {property.updated_at !== property.created_at && (
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>Last Updated</Text>
                                <Text style={styles.infoValue}>
                                    {formatDate(property.updated_at)}
                                </Text>
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>

            {/* Action Buttons */}
            <View style={styles.actionBar}>
                <TouchableOpacity style={styles.editButton} activeOpacity={0.8}>
                    <Text style={styles.editButtonText}>✏️ Edit Property</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteButton} activeOpacity={0.8}>
                    <Text style={styles.deleteButtonText}>🗑️ Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const PRIMARY = "#3B82F6";
const PRIMARY_DARK = "#2563EB";
const PRIMARY_LIGHT = "#DBEAFE";
const DANGER = "#EF4444";
const DANGER_LIGHT = "#FEE2E2";
const TEXT_PRIMARY = "#111827";
const TEXT_SECONDARY = "#6B7280";
const TEXT_LIGHT = "#9CA3AF";
const BORDER_COLOR = "#E5E7EB";
const BACKGROUND = "#F9FAFB";

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: BACKGROUND,
    },
    container: {
        flex: 1,
    },
    contentContainer: {
        padding: 20,
        paddingBottom: 100,
    },

    // Error State
    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: BACKGROUND,
    },
    errorText: {
        fontSize: 18,
        color: TEXT_SECONDARY,
        fontWeight: "600",
    },

    // Header Card
    headerCard: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 24,
        marginBottom: 20,
        alignItems: "center",
        borderWidth: 2,
        borderColor: BORDER_COLOR,
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    imagePlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 16,
        backgroundColor: PRIMARY_LIGHT,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
    },
    imagePlaceholderIcon: {
        fontSize: 50,
    },
    propertyName: {
        fontSize: 24,
        fontWeight: "800",
        color: TEXT_PRIMARY,
        marginBottom: 8,
        textAlign: "center",
        letterSpacing: -0.5,
    },
    propertyAddress: {
        fontSize: 16,
        color: TEXT_SECONDARY,
        fontWeight: "500",
        textAlign: "center",
    },

    // Section
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: TEXT_PRIMARY,
        marginBottom: 12,
        letterSpacing: -0.3,
    },

    // Card
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        borderWidth: 2,
        borderColor: BORDER_COLOR,
        gap: 16,
    },

    // Info Row
    infoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    infoLabel: {
        fontSize: 15,
        color: TEXT_SECONDARY,
        fontWeight: "600",
    },
    infoValue: {
        fontSize: 15,
        color: TEXT_PRIMARY,
        fontWeight: "700",
    },
    infoValuePrimary: {
        fontSize: 20,
        color: PRIMARY_DARK,
        fontWeight: "800",
        letterSpacing: -0.5,
    },

    // Badges
    badge: {
        backgroundColor: "#F3F4F6",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 14,
        color: TEXT_PRIMARY,
        fontWeight: "700",
    },
    preferenceBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    preferenceBadgeText: {
        fontSize: 14,
        fontWeight: "700",
    },

    // Notes
    notesText: {
        fontSize: 15,
        color: TEXT_PRIMARY,
        lineHeight: 22,
        fontWeight: "500",
    },

    // Action Bar
    actionBar: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: "row",
        padding: 16,
        gap: 12,
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderTopColor: BORDER_COLOR,
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: -2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
            },
            android: {
                elevation: 8,
            },
        }),
    },
    editButton: {
        flex: 1,
        backgroundColor: PRIMARY,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    editButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
    },
    deleteButton: {
        backgroundColor: DANGER_LIGHT,
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
        borderWidth: 1,
        borderColor: DANGER,
    },
    deleteButtonText: {
        color: DANGER,
        fontSize: 16,
        fontWeight: "700",
    },
});
