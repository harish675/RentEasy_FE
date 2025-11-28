import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    RefreshControl,
    Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getAllProperties } from "../../apis/property";

export default function PropertyListScreen() {
    const navigation = useNavigation<any>();
    const [properties, setProperties] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchProperties = async () => {
        try {
            const response = await getAllProperties();
            console.log("Property list response:", response);

            if (response && response.status === 200 && response.data) {
                // API returns data in data.records array
                const propertyList = response.data.records || [];
                setProperties(propertyList);
                console.log(`Loaded ${propertyList.length} properties`);
            } else {
                setProperties([]);
            }
        } catch (error) {
            console.error("Error fetching properties:", error);
            setProperties([]);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchProperties();
    };

    const formatCurrency = (amount: number) => {
        if (amount >= 100000) {
            return `₹${(amount / 100000).toFixed(1)}L`;
        } else if (amount >= 1000) {
            return `₹${(amount / 1000).toFixed(0)}K`;
        }
        return `₹${amount}`;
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

    const renderPropertyCard = (property: any) => {
        const preferenceColors = getPreferenceColor(property.preference);

        const navigateToDetails = () => {
            navigation.navigate("PropertyDetails", { property });
        };

        return (
            <TouchableOpacity
                key={property.id}
                style={styles.propertyCard}
                activeOpacity={0.7}
                onPress={navigateToDetails}
            >
                {/* Card Header with Image Placeholder */}
                <View style={styles.cardImageSection}>
                    <View style={styles.imagePlaceholder}>
                        <Text style={styles.imagePlaceholderIcon}>🏠</Text>
                    </View>
                    <View style={styles.cardHeaderInfo}>
                        <Text style={styles.propertyName} numberOfLines={1}>
                            {property.name}
                        </Text>
                        <Text style={styles.propertyAddress} numberOfLines={2}>
                            📍 {property.address}
                        </Text>
                    </View>
                </View>

                {/* Property Stats Row */}
                <View style={styles.statsRow}>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>Monthly Rent</Text>
                        <Text style={styles.statValue}>
                            {formatCurrency(property.monthly_rent)}
                        </Text>
                    </View>

                    {property.flat_number && (
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>Flat No.</Text>
                            <Text style={styles.statValue}>{property.flat_number}</Text>
                        </View>
                    )}

                    {property.due_date && (
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>Due Date</Text>
                            <Text style={styles.statValue}>{property.due_date}th</Text>
                        </View>
                    )}
                </View>

                {/* Property Details */}
                <View style={styles.detailsSection}>
                    <View style={styles.detailRow}>
                        <View style={styles.detailBadge}>
                            <Text style={styles.detailBadgeText}>
                                {formatPropertyType(property.type_of_property)}
                            </Text>
                        </View>

                        {property.preference && (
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
                        )}
                    </View>

                    {/* Additional Charges */}
                    {(property.maintenance_amount ||
                        property.deposit_amount ||
                        property.electricity_bill ||
                        property.wifi_bill) && (
                            <View style={styles.chargesRow}>
                                {property.maintenance_amount && (
                                    <Text style={styles.chargeText}>
                                        🔧 Maintenance: ₹{property.maintenance_amount}
                                    </Text>
                                )}
                                {property.deposit_amount && (
                                    <Text style={styles.chargeText}>
                                        💰 Deposit: ₹{property.deposit_amount}
                                    </Text>
                                )}
                            </View>
                        )}
                </View>

                {/* Card Footer with Actions */}
                <View style={styles.cardFooter}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => navigation.navigate("TenantList", {
                            propertyId: property.id,
                            propertyName: property.name
                        })}
                    >
                        <Text style={styles.actionButtonText}>👥 Tenants</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionButtonText}>💵 Rent</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.primaryActionButton}
                        onPress={navigateToDetails}
                    >
                        <Text style={styles.primaryActionButtonText}>View →</Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        );
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={PRIMARY} />
                <Text style={styles.loadingText}>Loading properties...</Text>
            </View>
        );
    }

    if (properties.length === 0) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.emptyIcon}>🏠</Text>
                <Text style={styles.emptyTitle}>No Properties Yet</Text>
                <Text style={styles.emptySubtitle}>
                    Start by adding your first rental property
                </Text>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => navigation.navigate("AddPropertyFlow")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.addButtonText}>+ Add Property</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.wrapper}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.heading}>My Properties</Text>
                    <Text style={styles.subheading}>
                        {properties.length}{" "}
                        {properties.length === 1 ? "property" : "properties"} listed
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.headerButton}
                    onPress={() => navigation.navigate("AddPropertyFlow")}
                    activeOpacity={0.7}
                >
                    <Text style={styles.headerButtonText}>+ Add</Text>
                </TouchableOpacity>
            </View>

            {/* Property List */}
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[PRIMARY]}
                        tintColor={PRIMARY}
                    />
                }
            >
                {properties.map((property) => renderPropertyCard(property))}
            </ScrollView>
        </View>
    );
}

const PRIMARY = "#3B82F6";
const PRIMARY_DARK = "#2563EB";
const PRIMARY_LIGHT = "#DBEAFE";
const SUCCESS = "#10B981";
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
        paddingTop: 12,
    },

    // Header
    header: {
        backgroundColor: "#fff",
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 4,
            },
            android: {
                elevation: 2,
            },
        }),
    },
    heading: {
        fontSize: 28,
        fontWeight: "800",
        color: TEXT_PRIMARY,
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    subheading: {
        fontSize: 15,
        color: TEXT_SECONDARY,
        fontWeight: "400",
    },
    headerButton: {
        backgroundColor: PRIMARY,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    headerButtonText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "700",
    },

    // Property Card
    propertyCard: {
        backgroundColor: "#fff",
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: BORDER_COLOR,
        overflow: "hidden",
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

    // Card Image Section
    cardImageSection: {
        flexDirection: "row",
        padding: 16,
        backgroundColor: "#FAFBFC",
        borderBottomWidth: 1,
        borderBottomColor: BORDER_COLOR,
    },
    imagePlaceholder: {
        width: 80,
        height: 80,
        borderRadius: 12,
        backgroundColor: PRIMARY_LIGHT,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 16,
    },
    imagePlaceholderIcon: {
        fontSize: 40,
    },
    cardHeaderInfo: {
        flex: 1,
        justifyContent: "center",
    },
    propertyName: {
        fontSize: 20,
        fontWeight: "800",
        color: TEXT_PRIMARY,
        marginBottom: 6,
        letterSpacing: -0.3,
    },
    propertyAddress: {
        fontSize: 14,
        color: TEXT_SECONDARY,
        fontWeight: "500",
        lineHeight: 20,
    },

    // Stats Row
    statsRow: {
        flexDirection: "row",
        padding: 16,
        gap: 12,
        borderBottomWidth: 1,
        borderBottomColor: BORDER_COLOR,
    },
    statBox: {
        flex: 1,
        backgroundColor: BACKGROUND,
        padding: 12,
        borderRadius: 10,
        alignItems: "center",
    },
    statLabel: {
        fontSize: 11,
        color: TEXT_LIGHT,
        fontWeight: "600",
        textTransform: "uppercase",
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    statValue: {
        fontSize: 16,
        fontWeight: "800",
        color: PRIMARY_DARK,
        letterSpacing: -0.3,
    },

    // Details Section
    detailsSection: {
        padding: 16,
        gap: 12,
    },
    detailRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },
    detailBadge: {
        backgroundColor: "#F3F4F6",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    detailBadgeText: {
        fontSize: 13,
        color: TEXT_PRIMARY,
        fontWeight: "700",
    },
    preferenceBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    preferenceBadgeText: {
        fontSize: 13,
        fontWeight: "700",
    },
    chargesRow: {
        gap: 6,
    },
    chargeText: {
        fontSize: 13,
        color: TEXT_SECONDARY,
        fontWeight: "600",
    },

    // Card Footer
    cardFooter: {
        flexDirection: "row",
        padding: 12,
        gap: 8,
        backgroundColor: "#FAFBFC",
        borderTopWidth: 1,
        borderTopColor: BORDER_COLOR,
    },
    actionButton: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: BORDER_COLOR,
        alignItems: "center",
    },
    actionButtonText: {
        fontSize: 13,
        fontWeight: "700",
        color: TEXT_SECONDARY,
    },
    primaryActionButton: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: PRIMARY,
        alignItems: "center",
    },
    primaryActionButtonText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#fff",
    },

    // Loading & Empty States
    centerContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: BACKGROUND,
        padding: 40,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: TEXT_SECONDARY,
        fontWeight: "500",
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: "800",
        color: TEXT_PRIMARY,
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    emptySubtitle: {
        fontSize: 16,
        color: TEXT_SECONDARY,
        marginBottom: 24,
        textAlign: "center",
    },
    addButton: {
        backgroundColor: PRIMARY,
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 12,
        ...Platform.select({
            ios: {
                shadowColor: PRIMARY,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    addButtonText: {
        color: "#fff",
        fontSize: 17,
        fontWeight: "700",
    },
});
