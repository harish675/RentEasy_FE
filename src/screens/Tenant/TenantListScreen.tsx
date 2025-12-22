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
    Modal,
    TextInput,
    Alert,
    ScrollView,
    Linking,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { getPropertyTenants } from "../../apis/tenant";
import { useAuthStore } from '../../store/authStore';
import { createRentPayment, getRentPaymentDetails } from "../../apis/rent";
import BASE_URL from "../../congif";

interface Tenant {
    id: string;
    full_name: string;
    phone: string;
    email: string;
    rent_amount: string;
    start_date: string;
    end_date: string | null;
    is_active: boolean;
    maintenance_applicable: boolean;
    electricity_bill_applicable?: boolean;
    wifi_bill_applicable?: boolean;
    utility_bill_applicable?: boolean;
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

export default function TenantListScreen({ route, navigation }: any) {
    const { propertyId, propertyName } = route.params;
    const [tenants, setTenants] = useState<Tenant[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [paymentDetailsModalVisible, setPaymentDetailsModalVisible] = useState(false);
    const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
    const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(null);
    const [loadingPaymentDetails, setLoadingPaymentDetails] = useState(false);
    const [electricityAmount, setElectricityAmount] = useState("");
    const [wifiAmount, setWifiAmount] = useState("");
    const [utilityAmount, setUtilityAmount] = useState("");
    const [maintenanceAmount, setMaintenanceAmount] = useState("");
    const [paymentDueDate, setPaymentDueDate] = useState("");
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const fetchTenants = async () => {
        try {
            const response = await getPropertyTenants(propertyId);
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
    }, [propertyId]);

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

    const formatDate = (dateString: string) => {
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

    const openPaymentModal = (tenant: Tenant) => {
        setSelectedTenant(tenant);
        setElectricityAmount("");
        setWifiAmount("");
        setUtilityAmount("");
        setMaintenanceAmount("");
        setPaymentDueDate("");
        setModalVisible(true);
    };

    const openPaymentDetailsModal = async (tenant: Tenant) => {
        setSelectedTenant(tenant);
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

    const downloadInvoice = async (receiptUrl: string) => {
        try {
            // Extract filename from receiptUrl (e.g., "/static/invoices/Harish_Jadhav_Nov_2025.pdf" -> "Harish_Jadhav_Nov_2025.pdf")
            const fileName = receiptUrl.split('/').pop();

            if (!fileName) {
                console.error("Invalid receipt URL:", receiptUrl);
                Alert.alert("Error", "Invalid invoice URL");
                return;
            }

            const encodedFileName = encodeURIComponent(`invoice/${fileName}`);

            // Get token
            const token = useAuthStore.getState().token;

            // Fetch presigned URL from backend
            const response = await fetch(`${BASE_URL}/file-handling/download?file_name=${encodedFileName}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            const { url } = data;

            if (!url) {
                Alert.alert("Error", "Failed to get download URL");
                return;
            }

            console.log("Opening invoice URL:", url);
            const supported = await Linking.canOpenURL(url);

            if (supported) {
                await Linking.openURL(url);
            } else {
                Alert.alert("Error", "Cannot open this URL: " + url);
            }
        } catch (error) {
            console.error("Error downloading invoice:", error);
            Alert.alert("Error", "Failed to download invoice");
        }
    };

    const handleCreatePayment = async () => {
        if (!selectedTenant) return;

        const payload: any = {
            tenant_id: selectedTenant.id,
        };

        if (selectedTenant.electricity_bill_applicable && electricityAmount) {
            payload.electricity_amount = parseFloat(electricityAmount);
        }
        if (selectedTenant.wifi_bill_applicable && wifiAmount) {
            payload.wifi_amount = parseFloat(wifiAmount);
        }
        if (selectedTenant.utility_bill_applicable && utilityAmount) {
            payload.utility_amount = parseFloat(utilityAmount);
        }
        if (selectedTenant.maintenance_applicable && maintenanceAmount) {
            payload.maintenance_amount = parseFloat(maintenanceAmount);
        }
        if (paymentDueDate) {
            payload.payment_due_date = paymentDueDate;
        }

        try {
            setSubmitting(true);
            const response = await createRentPayment(payload);

            if (response && response.status === 200) {
                Alert.alert("Success", "Rent payment created successfully!");
                setModalVisible(false);
                fetchTenants();
            } else {
                Alert.alert("Error", response?.message || "Failed to create payment");
            }
        } catch (error) {
            console.error("Error creating payment:", error);
            Alert.alert("Error", "Failed to create payment");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDateChange = (event: any, selectedDate?: Date) => {
        if (Platform.OS === "android") {
            setShowDatePicker(false);
        }

        if (event.type === "set" && selectedDate) {
            const formatted = selectedDate.toISOString().split("T")[0];
            setPaymentDueDate(formatted);
            if (Platform.OS === "ios") {
                setShowDatePicker(false);
            }
        } else if (event.type === "dismissed") {
            setShowDatePicker(false);
        }
    };

    const renderTenantCard = ({ item }: { item: Tenant }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View>
                    <Text style={styles.tenantName}>{item.full_name}</Text>
                    <Text style={styles.tenantPhone}>{item.phone}</Text>
                </View>
                <View style={[styles.statusBadge, item.is_active ? styles.activeBadge : styles.inactiveBadge]}>
                    <Text style={[styles.statusText, item.is_active ? styles.activeText : styles.inactiveText]}>
                        {item.is_active ? "Active" : "Inactive"}
                    </Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailsRow}>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Rent</Text>
                    <Text style={styles.detailValue}>{formatCurrency(item.rent_amount)}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Start Date</Text>
                    <Text style={styles.detailValue}>{formatDate(item.start_date)}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>End Date</Text>
                    <Text style={styles.detailValue}>{formatDate(item.end_date || "")}</Text>
                </View>
            </View>

            {!item.invoice_generated ? (
                <TouchableOpacity
                    style={styles.paymentButton}
                    onPress={() => openPaymentModal(item)}
                    activeOpacity={0.7}
                >
                    <Text style={styles.paymentButtonText}>💳 Create Payment</Text>
                </TouchableOpacity>
            ) : (
                <TouchableOpacity
                    style={styles.viewPaymentButton}
                    onPress={() => openPaymentDetailsModal(item)}
                    activeOpacity={0.7}
                >
                    <Text style={styles.viewPaymentButtonText}>👁️ View Payment Details</Text>
                </TouchableOpacity>
            )}
        </View>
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
                    <Text style={styles.headerTitle}>Tenants</Text>
                    <Text style={styles.headerSubtitle}>{propertyName}</Text>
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
                        <Text style={styles.emptyText}>No tenants found for this property.</Text>
                    </View>
                }
            />

            {/* Payment Modal */}
            <Modal
                visible={modalVisible}
                transparent
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Create Rent Payment</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Text style={styles.closeButton}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={styles.modalBody}>
                            {selectedTenant && (
                                <>
                                    <View style={styles.tenantInfo}>
                                        <Text style={styles.tenantInfoLabel}>Tenant</Text>
                                        <Text style={styles.tenantInfoValue}>{selectedTenant.full_name}</Text>
                                    </View>

                                    <View style={styles.tenantInfo}>
                                        <Text style={styles.tenantInfoLabel}>Monthly Rent</Text>
                                        <Text style={styles.tenantInfoValue}>{formatCurrency(selectedTenant.rent_amount)}</Text>
                                    </View>

                                    <View style={styles.divider} />

                                    {selectedTenant.electricity_bill_applicable && (
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>⚡ Electricity Amount</Text>
                                            <TextInput
                                                style={styles.modalInput}
                                                placeholder="Enter amount"
                                                placeholderTextColor="#9CA3AF"
                                                value={electricityAmount}
                                                onChangeText={setElectricityAmount}
                                                keyboardType="numeric"
                                            />
                                        </View>
                                    )}

                                    {selectedTenant.wifi_bill_applicable && (
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>📶 WiFi Amount</Text>
                                            <TextInput
                                                style={styles.modalInput}
                                                placeholder="Enter amount"
                                                placeholderTextColor="#9CA3AF"
                                                value={wifiAmount}
                                                onChangeText={setWifiAmount}
                                                keyboardType="numeric"
                                            />
                                        </View>
                                    )}

                                    {selectedTenant.utility_bill_applicable && (
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>💧 Other Utility Amount</Text>
                                            <TextInput
                                                style={styles.modalInput}
                                                placeholder="Enter amount"
                                                placeholderTextColor="#9CA3AF"
                                                value={utilityAmount}
                                                onChangeText={setUtilityAmount}
                                                keyboardType="numeric"
                                            />
                                        </View>
                                    )}

                                    {selectedTenant.maintenance_applicable && (
                                        <View style={styles.inputGroup}>
                                            <Text style={styles.inputLabel}>🔧 Maintenance Amount</Text>
                                            <TextInput
                                                style={styles.modalInput}
                                                placeholder="Enter amount"
                                                placeholderTextColor="#9CA3AF"
                                                value={maintenanceAmount}
                                                onChangeText={setMaintenanceAmount}
                                                keyboardType="numeric"
                                            />
                                        </View>
                                    )}

                                    <View style={styles.inputGroup}>
                                        <Text style={styles.inputLabel}>📅 Payment Due Date (Optional)</Text>
                                        {Platform.OS === "web" ? (
                                            <TextInput
                                                style={styles.modalInput}
                                                placeholder="YYYY-MM-DD"
                                                placeholderTextColor="#9CA3AF"
                                                value={paymentDueDate}
                                                onChangeText={setPaymentDueDate}
                                                // @ts-ignore - web-specific prop
                                                type="date"
                                            />
                                        ) : (
                                            <TouchableOpacity
                                                style={styles.datePickerButton}
                                                onPress={() => setShowDatePicker(true)}
                                            >
                                                <Text style={paymentDueDate ? styles.datePickerText : styles.datePickerPlaceholder}>
                                                    {paymentDueDate || "Select date"}
                                                </Text>
                                                <Text style={styles.calendarIcon}>📅</Text>
                                            </TouchableOpacity>
                                        )}
                                    </View>

                                    {showDatePicker && Platform.OS !== "web" && (
                                        <DateTimePicker
                                            value={paymentDueDate ? new Date(paymentDueDate) : new Date()}
                                            mode="date"
                                            display={Platform.OS === "ios" ? "spinner" : "default"}
                                            onChange={handleDateChange}
                                        />
                                    )}
                                </>
                            )}
                        </ScrollView>

                        <View style={styles.modalFooter}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.submitButton, submitting && styles.submitButtonDisabled]}
                                onPress={handleCreatePayment}
                                disabled={submitting}
                            >
                                {submitting ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.submitButtonText}>Create Payment</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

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
                                        <Text style={styles.tenantInfoLabel}>Tenant</Text>
                                        <Text style={styles.tenantInfoValue}>{selectedTenant?.full_name}</Text>
                                    </View>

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

                                    <Text style={styles.sectionTitle}>Amount Breakdown</Text>

                                    <View style={styles.amountRow}>
                                        <Text style={styles.amountLabel}>Rent Amount</Text>
                                        <Text style={styles.amountValue}>{formatCurrency(paymentDetails.rent_amount.toString())}</Text>
                                    </View>

                                    {paymentDetails.electricity_amount !== null && (
                                        <View style={styles.amountRow}>
                                            <Text style={styles.amountLabel}>⚡ Electricity</Text>
                                            <Text style={styles.amountValue}>{formatCurrency(paymentDetails.electricity_amount.toString())}</Text>
                                        </View>
                                    )}

                                    {paymentDetails.wifi_amount !== null && (
                                        <View style={styles.amountRow}>
                                            <Text style={styles.amountLabel}>📶 WiFi</Text>
                                            <Text style={styles.amountValue}>{formatCurrency(paymentDetails.wifi_amount.toString())}</Text>
                                        </View>
                                    )}

                                    {paymentDetails.utility_amount !== null && (
                                        <View style={styles.amountRow}>
                                            <Text style={styles.amountLabel}>💧 Other Utility</Text>
                                            <Text style={styles.amountValue}>{formatCurrency(paymentDetails.utility_amount.toString())}</Text>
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

                                    {paymentDetails.receipt_url && (
                                        <TouchableOpacity
                                            style={styles.downloadButton}
                                            onPress={() => downloadInvoice(paymentDetails.receipt_url)}
                                            activeOpacity={0.7}
                                        >
                                            <Text style={styles.downloadButtonText}>📥 Download Invoice</Text>
                                        </TouchableOpacity>
                                    )}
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
    tenantName: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 4,
    },
    tenantPhone: {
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
    detailsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    detailItem: {
        flex: 1,
    },
    detailLabel: {
        fontSize: 12,
        color: "#6B7280",
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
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
    paymentButton: {
        marginTop: 12,
        backgroundColor: "#3B82F6",
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    paymentButtonText: {
        color: "#fff",
        fontSize: 14,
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
    inputGroup: {
        marginBottom: 16,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 8,
    },
    modalInput: {
        borderWidth: 2,
        borderColor: "#E5E7EB",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        color: "#111827",
    },
    datePickerButton: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#E5E7EB",
        borderRadius: 8,
        padding: 12,
    },
    datePickerText: {
        fontSize: 16,
        color: "#111827",
    },
    datePickerPlaceholder: {
        fontSize: 16,
        color: "#9CA3AF",
    },
    calendarIcon: {
        fontSize: 20,
    },
    modalFooter: {
        flexDirection: "row",
        padding: 20,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: "#E5E7EB",
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: "#E5E7EB",
        alignItems: "center",
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#6B7280",
    },
    submitButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: "#10B981",
        alignItems: "center",
    },
    submitButtonDisabled: {
        backgroundColor: "#9CA3AF",
    },
    submitButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#fff",
    },
    viewPaymentButton: {
        marginTop: 12,
        backgroundColor: "#10B981",
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    viewPaymentButtonText: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "600",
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
    paymentStatusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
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
    sectionTitle: {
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
    downloadButton: {
        marginTop: 16,
        backgroundColor: "#8B5CF6",
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    downloadButtonText: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "600",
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
