import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    Platform,
    RefreshControl,
} from "react-native";
import { getAllTenants } from "../../apis/tenant";

interface Tenant {
    id: string;
    full_name: string;
    phone: string;
    email: string | null;
    rent_amount: string;
    deposit_amount: string;
    start_date: string;
    end_date: string | null;
    is_active: boolean;
    property_id: string;
    property_name: string;
    property_address: string;
    payment_status: string;
    total_amount_due: string;
    maintenance_applicable: boolean;
    electricity_bill_applicable: boolean;
    wifi_bill_applicable: boolean;
    utility_bill_applicable: boolean;
    invoice_generated?: boolean;
    payment_verified?: boolean;
}

export default function AllTenantsListScreen({ navigation }: any) {
    const [tenants, setTenants] = useState<Tenant[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchTenants = async () => {
        try {
            const response = await getAllTenants(0, 100);
            if (response && response.data && response.data.records) {
                setTenants(response.data.records);
            }
        } catch (error) {
            console.error("Error fetching tenants:", error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchTenants();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchTenants();
    };

    const formatCurrency = (amount: string) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(Number(amount));
    };

    const renderTenantCard = ({ item }: { item: Tenant }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("TenantDetail", { tenant: item })}
            activeOpacity={0.7}
        >
            <View style={styles.cardHeader}>
                <View style={styles.leftSection}>
                    <Text style={styles.tenantName}>{item.full_name}</Text>
                    <Text style={styles.propertyName}>{item.property_name}</Text>
                </View>
                <View style={[styles.statusBadge, item.is_active ? styles.activeBadge : styles.inactiveBadge]}>
                    <Text style={[styles.statusText, item.is_active ? styles.activeText : styles.inactiveText]}>
                        {item.is_active ? "Active" : "Inactive"}
                    </Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.cardFooter}>
                <View style={styles.footerLeft}>
                    <Text style={styles.footerLabel}>Payment Status</Text>
                    <View style={[
                        styles.paymentStatusBadge,
                        item.payment_status === "PAID" ? styles.paidBadge : styles.pendingBadge
                    ]}>
                        <Text style={[
                            styles.paymentStatusText,
                            item.payment_status === "PAID" ? styles.paidText : styles.pendingText
                        ]}>
                            {item.payment_status}
                        </Text>
                    </View>
                </View>
                <View style={styles.footerRight}>
                    <Text style={styles.footerLabel}>Amount Due</Text>
                    <Text style={styles.amountDue}>{formatCurrency(item.total_amount_due)}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#3B82F6" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <View>
                    <Text style={styles.headerTitle}>All Tenants</Text>
                    <Text style={styles.headerSubtitle}>{tenants.length} tenant{tenants.length !== 1 ? 's' : ''}</Text>
                </View>
            </View>

            <FlatList
                data={tenants}
                renderItem={renderTenantCard}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#3B82F6"]} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No tenants found.</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F9FAFB",
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F9FAFB",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
        backgroundColor: "#fff",
        borderBottomWidth: 1,
        borderBottomColor: "#E5E7EB",
    },
    backButton: {
        marginRight: 16,
        padding: 8,
    },
    backButtonText: {
        fontSize: 24,
        color: "#111827",
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111827",
    },
    headerSubtitle: {
        fontSize: 14,
        color: "#6B7280",
        marginTop: 2,
    },
    listContainer: {
        padding: 16,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 12,
    },
    leftSection: {
        flex: 1,
    },
    tenantName: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 4,
    },
    propertyName: {
        fontSize: 14,
        color: "#6B7280",
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    activeBadge: {
        backgroundColor: "#DCFCE7",
    },
    inactiveBadge: {
        backgroundColor: "#F3F4F6",
    },
    statusText: {
        fontSize: 12,
        fontWeight: "600",
    },
    activeText: {
        color: "#166534",
    },
    inactiveText: {
        color: "#4B5563",
    },
    divider: {
        height: 1,
        backgroundColor: "#E5E7EB",
        marginVertical: 12,
    },
    cardFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    footerLeft: {
        flex: 1,
    },
    footerRight: {
        flex: 1,
        alignItems: "flex-end",
    },
    footerLabel: {
        fontSize: 12,
        color: "#6B7280",
        marginBottom: 4,
    },
    paymentStatusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: "flex-start",
    },
    paidBadge: {
        backgroundColor: "#DCFCE7",
    },
    pendingBadge: {
        backgroundColor: "#FEF3C7",
    },
    paymentStatusText: {
        fontSize: 12,
        fontWeight: "600",
    },
    paidText: {
        color: "#166534",
    },
    pendingText: {
        color: "#92400E",
    },
    amountDue: {
        fontSize: 16,
        fontWeight: "700",
        color: "#DC2626",
    },
    emptyContainer: {
        padding: 40,
        alignItems: "center",
    },
    emptyText: {
        fontSize: 16,
        color: "#6B7280",
        textAlign: "center",
    },
});
