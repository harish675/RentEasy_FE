import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Platform,
    Alert,
    Modal,
    ActivityIndicator,
} from "react-native";
import { getRentPaymentDetails } from "../../apis/rent";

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

interface PaymentDetails {
    id: string;
    tenant_id: string;
    property_id: string;
    user_id: string;
    month: string;
    total_amount_due: string;
    total_amount_paid: string;
    payment_date: string | null;
    payment_status: string;
    receipt_url: string;
    rent_amount: number;
    electricity_amount: number | null;
    wifi_amount: number | null;
    utility_amount: number | null;
    payment_mode: string;
    payment_receipt_url: string | null;
    payment_due_date: string;
    created_at: string;
    created_by: string;
    updated_at: string;
    updated_by: string;
}

export default function TenantDetailScreen({ route, navigation }: any) {
    const { tenant } = route.params as { tenant: Tenant };
    const [paymentDetailsModalVisible, setPaymentDetailsModalVisible] = useState(false);
    const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(null);
    const [loadingPaymentDetails, setLoadingPaymentDetails] = useState(false);

    const formatCurrency = (amount: string | number) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(Number(amount));
    };

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const getCurrentMonth = () => {
        const now = new Date();
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const month = monthNames[now.getMonth()];
        const year = now.getFullYear();
        return `${month} ${year}`;
    };

    const handleDeactivateTenant = () => {
        Alert.alert(
            "Deactivate Tenant",
            `Are you sure you want to deactivate ${tenant.full_name}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Deactivate",
                    style: "destructive",
                    onPress: () => {
                        // TODO: Implement deactivate tenant API call
                        Alert.alert("Info", "Deactivate tenant functionality will be implemented soon");
                    },
                },
            ]
        );
    };

    const handleViewCurrentPayment = async () => {
        setLoadingPaymentDetails(true);
        setPaymentDetailsModalVisible(true);

        try {
            const currentMonth = getCurrentMonth();
            const response = await getRentPaymentDetails(tenant.id, currentMonth);

            if (response && response.status === 200 && response.data) {
                setPaymentDetails(response.data);
            } else {
                Alert.alert("Error", response?.message || "Failed to fetch payment details");
                setPaymentDetailsModalVisible(false);
            }
        } catch (error) {
            console.error("Error fetching payment details:", error);
            Alert.alert("Error", "Failed to fetch payment details");
            setPaymentDetailsModalVisible(false);
        } finally {
            setLoadingPaymentDetails(false);
        }
    };

    const handlePaymentHistory = () => {
        Alert.alert("Info", "Payment history functionality will be implemented soon");
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <View>
                    <Text style={styles.headerTitle}>Tenant Details</Text>
                    <Text style={styles.headerSubtitle}>{tenant.full_name}</Text>
                </View>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Status Badge */}
                <View style={styles.statusContainer}>
                    <View style={[styles.statusBadge, tenant.is_active ? styles.activeBadge : styles.inactiveBadge]}>
                        <Text style={[styles.statusText, tenant.is_active ? styles.activeText : styles.inactiveText]}>
                            {tenant.is_active ? "Active Tenant" : "Inactive Tenant"}
                        </Text>
                    </View>
                </View>

                {/* Personal Information */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Personal Information</Text>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Full Name</Text>
                        <Text style={styles.infoValue}>{tenant.full_name}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Phone</Text>
                        <Text style={styles.infoValue}>{tenant.phone}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Email</Text>
                        <Text style={styles.infoValue}>{tenant.email || "-"}</Text>
                    </View>
                </View>

                {/* Property Information */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Property Information</Text>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Property Name</Text>
                        <Text style={styles.infoValue}>{tenant.property_name}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Address</Text>
                        <Text style={styles.infoValue}>{tenant.property_address}</Text>
                    </View>
                </View>

                {/* Financial Information */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Financial Information</Text>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Monthly Rent</Text>
                        <Text style={styles.infoValueHighlight}>{formatCurrency(tenant.rent_amount)}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Deposit Amount</Text>
                        <Text style={styles.infoValue}>{formatCurrency(tenant.deposit_amount)}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Payment Status</Text>
                        <View style={[
                            styles.paymentStatusBadge,
                            tenant.payment_status === "PAID" ? styles.paidBadge : styles.pendingBadge
                        ]}>
                            <Text style={[
                                styles.paymentStatusText,
                                tenant.payment_status === "PAID" ? styles.paidText : styles.pendingText
                            ]}>
                                {tenant.payment_status}
                            </Text>
                        </View>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Total Amount Due</Text>
                        <Text style={styles.infoValueDanger}>{formatCurrency(tenant.total_amount_due)}</Text>
                    </View>
                </View>

                {/* Applicable Bills */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Applicable Bills</Text>
                    <View style={styles.billsGrid}>
                        <View style={[styles.billItem, tenant.electricity_bill_applicable && styles.billItemActive]}>
                            <Text style={styles.billIcon}>⚡</Text>
                            <Text style={styles.billLabel}>Electricity</Text>
                        </View>
                        <View style={[styles.billItem, tenant.wifi_bill_applicable && styles.billItemActive]}>
                            <Text style={styles.billIcon}>📶</Text>
                            <Text style={styles.billLabel}>WiFi</Text>
                        </View>
                        <View style={[styles.billItem, tenant.utility_bill_applicable && styles.billItemActive]}>
                            <Text style={styles.billIcon}>💧</Text>
                            <Text style={styles.billLabel}>Utility</Text>
                        </View>
                        <View style={[styles.billItem, tenant.maintenance_applicable && styles.billItemActive]}>
                            <Text style={styles.billIcon}>🔧</Text>
                            <Text style={styles.billLabel}>Maintenance</Text>
                        </View>
                    </View>
                </View>

                {/* Tenancy Period */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Tenancy Period</Text>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Start Date</Text>
                        <Text style={styles.infoValue}>{formatDate(tenant.start_date)}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>End Date</Text>
                        <Text style={styles.infoValue}>{formatDate(tenant.end_date)}</Text>
                    </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionsSection}>
                    <Text style={styles.sectionTitle}>Actions</Text>

                    {tenant.is_active && (
                        <TouchableOpacity
                            style={styles.deactivateButton}
                            onPress={handleDeactivateTenant}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.deactivateButtonText}>🚫 Deactivate Tenant</Text>
                        </TouchableOpacity>
                    )}

                    {!tenant.invoice_generated ? (
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => Alert.alert("Info", "Create payment functionality - navigate to property tenant list to create payment")}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.actionButtonText}>💳 Create Payment</Text>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity
                            style={styles.viewPaymentButton}
                            onPress={handleViewCurrentPayment}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.viewPaymentButtonText}>👁️ View Payment Details</Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handlePaymentHistory}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.actionButtonText}>📊 Payment History</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Payment Details Modal */}
            <Modal
                visible={paymentDetailsModalVisible}
                transparent
                animationType="slide"
                onRequestClose={() => setPaymentDetailsModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Payment Details</Text>
                            <TouchableOpacity onPress={() => setPaymentDetailsModalVisible(false)}>
                                <Text style={styles.closeButton}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView
                            style={styles.modalBody}
                            contentContainerStyle={styles.modalBodyContent}
                        >
                            {loadingPaymentDetails ? (
                                <View style={styles.loadingContainer}>
                                    <ActivityIndicator size="large" color="#3B82F6" />
                                </View>
                            ) : paymentDetails ? (
                                <>
                                    <View style={styles.tenantInfo}>
                                        <Text style={styles.tenantInfoLabel}>Month</Text>
                                        <Text style={styles.tenantInfoValue}>{paymentDetails.month}</Text>
                                    </View>

                                    <View style={styles.divider} />

                                    <View style={styles.paymentStatusContainer}>
                                        <Text style={styles.paymentStatusLabel}>Payment Status</Text>
                                        <View style={[
                                            styles.paymentStatusBadge,
                                            paymentDetails.payment_status === "PAID" ? styles.paidBadge : styles.pendingBadge
                                        ]}>
                                            <Text style={[
                                                styles.paymentStatusText,
                                                paymentDetails.payment_status === "PAID" ? styles.paidText : styles.pendingText
                                            ]}>
                                                {paymentDetails.payment_status}
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={styles.divider} />

                                    <Text style={styles.modalSectionTitle}>Amount Breakdown</Text>

                                    <View style={styles.amountRow}>
                                        <Text style={styles.amountLabel}>Rent Amount</Text>
                                        <Text style={styles.amountValue}>{formatCurrency(paymentDetails.rent_amount)}</Text>
                                    </View>

                                    {paymentDetails.electricity_amount !== null && (
                                        <View style={styles.amountRow}>
                                            <Text style={styles.amountLabel}>⚡ Electricity</Text>
                                            <Text style={styles.amountValue}>{formatCurrency(paymentDetails.electricity_amount)}</Text>
                                        </View>
                                    )}

                                    {paymentDetails.wifi_amount !== null && (
                                        <View style={styles.amountRow}>
                                            <Text style={styles.amountLabel}>📶 WiFi</Text>
                                            <Text style={styles.amountValue}>{formatCurrency(paymentDetails.wifi_amount)}</Text>
                                        </View>
                                    )}

                                    {paymentDetails.utility_amount !== null && (
                                        <View style={styles.amountRow}>
                                            <Text style={styles.amountLabel}>💧 Other Utility</Text>
                                            <Text style={styles.amountValue}>{formatCurrency(paymentDetails.utility_amount)}</Text>
                                        </View>
                                    )}

                                    <View style={styles.divider} />

                                    <View style={styles.totalRow}>
                                        <Text style={styles.totalLabel}>Total Amount Due</Text>
                                        <Text style={styles.totalValue}>{formatCurrency(paymentDetails.total_amount_due)}</Text>
                                    </View>

                                    <View style={styles.totalRow}>
                                        <Text style={styles.totalLabel}>Total Amount Paid</Text>
                                        <Text style={styles.totalValuePaid}>{formatCurrency(paymentDetails.total_amount_paid)}</Text>
                                    </View>

                                    <View style={styles.divider} />

                                    <View style={styles.tenantInfo}>
                                        <Text style={styles.tenantInfoLabel}>Payment Due Date</Text>
                                        <Text style={styles.tenantInfoValue}>{formatDate(paymentDetails.payment_due_date)}</Text>
                                    </View>

                                    {paymentDetails.payment_date && (
                                        <View style={styles.tenantInfo}>
                                            <Text style={styles.tenantInfoLabel}>Payment Date</Text>
                                            <Text style={styles.tenantInfoValue}>{formatDate(paymentDetails.payment_date)}</Text>
                                        </View>
                                    )}

                                    <View style={styles.tenantInfo}>
                                        <Text style={styles.tenantInfoLabel}>Payment Mode</Text>
                                        <Text style={styles.tenantInfoValue}>{paymentDetails.payment_mode}</Text>
                                    </View>
                                </>
                            ) : (
                                <Text style={styles.emptyText}>No payment details available</Text>
                            )}
                        </ScrollView>

                        <View style={styles.modalFooter}>
                            <TouchableOpacity
                                style={styles.closeModalButton}
                                onPress={() => setPaymentDetailsModalVisible(false)}
                            >
                                <Text style={styles.closeModalButtonText}>Close</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
    content: {
        flex: 1,
        padding: 16,
    },
    statusContainer: {
        alignItems: "center",
        marginBottom: 24,
    },
    statusBadge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    activeBadge: {
        backgroundColor: "#DCFCE7",
    },
    inactiveBadge: {
        backgroundColor: "#F3F4F6",
    },
    statusText: {
        fontSize: 14,
        fontWeight: "700",
    },
    activeText: {
        color: "#166534",
    },
    inactiveText: {
        color: "#4B5563",
    },
    section: {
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
    sectionTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 16,
    },
    infoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    infoLabel: {
        fontSize: 14,
        color: "#6B7280",
        flex: 1,
    },
    infoValue: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
        flex: 1,
        textAlign: "right",
    },
    infoValueHighlight: {
        fontSize: 14,
        fontWeight: "700",
        color: "#3B82F6",
        flex: 1,
        textAlign: "right",
    },
    infoValueDanger: {
        fontSize: 14,
        fontWeight: "700",
        color: "#DC2626",
        flex: 1,
        textAlign: "right",
    },
    paymentStatusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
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
    billsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
    },
    billItem: {
        flex: 1,
        minWidth: "45%",
        backgroundColor: "#F3F4F6",
        padding: 12,
        borderRadius: 12,
        alignItems: "center",
        opacity: 0.5,
    },
    billItemActive: {
        backgroundColor: "#DBEAFE",
        opacity: 1,
    },
    billIcon: {
        fontSize: 24,
        marginBottom: 4,
    },
    billLabel: {
        fontSize: 12,
        fontWeight: "600",
        color: "#111827",
    },
    actionsSection: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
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
    deactivateButton: {
        backgroundColor: "#DC2626",
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 12,
    },
    deactivateButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    actionButton: {
        backgroundColor: "#3B82F6",
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 12,
    },
    actionButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    viewPaymentButton: {
        marginBottom: 12,
        backgroundColor: "#10B981",
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
    },
    viewPaymentButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "flex-end",
    },
    modalContent: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: "80%",
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: "#E5E7EB",
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
    },
    closeButton: {
        fontSize: 24,
        color: "#6B7280",
    },
    modalBody: {
        padding: 20,
    },
    modalBodyContent: {
        paddingBottom: 20,
    },
    loadingContainer: {
        padding: 40,
        alignItems: "center",
    },
    tenantInfo: {
        marginBottom: 12,
    },
    tenantInfoLabel: {
        fontSize: 12,
        color: "#6B7280",
        marginBottom: 4,
    },
    tenantInfoValue: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
    divider: {
        height: 1,
        backgroundColor: "#E5E7EB",
        marginVertical: 12,
    },
    paymentStatusContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    paymentStatusLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
    },
    modalSectionTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 12,
    },
    amountRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    amountLabel: {
        fontSize: 14,
        color: "#6B7280",
    },
    amountValue: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
    },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    totalLabel: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
    },
    totalValue: {
        fontSize: 16,
        fontWeight: "700",
        color: "#DC2626",
    },
    totalValuePaid: {
        fontSize: 16,
        fontWeight: "700",
        color: "#10B981",
    },
    emptyText: {
        fontSize: 16,
        color: "#6B7280",
        textAlign: "center",
    },
    modalFooter: {
        flexDirection: "row",
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: "#E5E7EB",
    },
    closeModalButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: "#6B7280",
        alignItems: "center",
    },
    closeModalButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#fff",
    },
});
