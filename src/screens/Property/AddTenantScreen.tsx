import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
    Alert,
    ActivityIndicator,
    ToastAndroid,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { getAllProperties } from "../../apis/property";
import { createTenant } from "../../apis/tenant";

interface Property {
    id: string;
    name: string;
    address: string;
}

export default function AddTenantScreen({ navigation }: any) {
    // Property selection
    const [properties, setProperties] = useState<Property[]>([]);
    const [selectedPropertyId, setSelectedPropertyId] = useState("");
    const [loadingProperties, setLoadingProperties] = useState(true);

    // Form fields
    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [showStartPicker, setShowStartPicker] = useState(false);
    const [showEndPicker, setShowEndPicker] = useState(false);
    const [rentAmount, setRentAmount] = useState("");
    const [depositAmount, setDepositAmount] = useState("");

    // Utility flags
    const [maintenanceApplicable, setMaintenanceApplicable] = useState(false);
    const [electricityBillApplicable, setElectricityBillApplicable] = useState(false);
    const [wifiBillApplicable, setWifiBillApplicable] = useState(false);
    const [utilityBillApplicable, setUtilityBillApplicable] = useState(false);

    // UI states
    const [submitting, setSubmitting] = useState(false);

    // Fetch properties on mount
    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        try {
            setLoadingProperties(true);
            const response = await getAllProperties();

            if (response && response.data && response.data.records) {
                setProperties(response.data.records);
                if (response.data.records.length > 0) {
                    setSelectedPropertyId(response.data.records[0].id);
                }
            }
        } catch (error) {
            console.error("Error fetching properties:", error);
            Alert.alert("Error", "Failed to load properties. Please try again.");
        } finally {
            setLoadingProperties(false);
        }
    };

    const showToast = (message: string) => {
        if (Platform.OS === "android") {
            ToastAndroid.show(message, ToastAndroid.SHORT);
        }
    };

    const validateForm = () => {
        if (!selectedPropertyId) {
            Alert.alert("Validation Error", "Please select a property");
            return false;
        }
        if (!fullName.trim()) {
            Alert.alert("Validation Error", "Please enter tenant's full name");
            return false;
        }
        if (!phone.trim()) {
            Alert.alert("Validation Error", "Please enter phone number");
            return false;
        }
        if (!startDate.trim()) {
            Alert.alert("Validation Error", "Please enter start date");
            return false;
        }
        if (!rentAmount.trim()) {
            Alert.alert("Validation Error", "Please enter rent amount");
            return false;
        }

        // Phone validation (min 10 digits)
        const cleanedPhone = phone.replace(/[^0-9]/g, "");
        if (cleanedPhone.length < 10) {
            Alert.alert("Validation Error", "Phone number must be at least 10 digits");
            return false;
        }

        // Email validation (if provided)
        if (email.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                Alert.alert("Validation Error", "Please enter a valid email address");
                return false;
            }
        }

        // Date format validation (YYYY-MM-DD)
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(startDate)) {
            Alert.alert(
                "Validation Error",
                "Start date must be in YYYY-MM-DD format (e.g., 2024-01-15)"
            );
            return false;
        }

        if (endDate.trim() && !dateRegex.test(endDate)) {
            Alert.alert(
                "Validation Error",
                "End date must be in YYYY-MM-DD format (e.g., 2024-12-31)"
            );
            return false;
        }

        // End date must be after start date
        if (endDate.trim()) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            if (end <= start) {
                Alert.alert("Validation Error", "End date must be after start date");
                return false;
            }
        }

        // Rent amount validation
        const rent = parseFloat(rentAmount);
        if (isNaN(rent) || rent <= 0) {
            Alert.alert("Validation Error", "Please enter a valid rent amount");
            return false;
        }

        // Deposit amount validation (if provided)
        if (depositAmount.trim()) {
            const deposit = parseFloat(depositAmount);
            if (isNaN(deposit) || deposit < 0) {
                Alert.alert("Validation Error", "Please enter a valid deposit amount");
                return false;
            }
        }

        return true;
    };

    const handleSubmit = async () => {
        if (!validateForm()) {
            return;
        }

        try {
            setSubmitting(true);

            const payload = {
                property_id: selectedPropertyId,
                full_name: fullName.trim(),
                phone: phone.trim(),
                email: email.trim() || null,
                start_date: startDate.trim(),
                end_date: endDate.trim() || null,
                rent_amount: parseFloat(rentAmount),
                deposit_amount: depositAmount.trim() ? parseFloat(depositAmount) : null,
                maintenance_applicable: maintenanceApplicable,
                electricity_bill_applicable: electricityBillApplicable,
                wifi_bill_applicable: wifiBillApplicable,
                utility_bill_applicable: utilityBillApplicable,
            };

            console.log("Submitting tenant:", payload);
            const response = await createTenant(payload);

            if (response && response.status === 200) {
                showToast("Tenant added successfully! 🎉");
                navigation.goBack();
            } else {
                const errorMessage =
                    response?.detail || "Failed to add tenant. Please try again.";
                Alert.alert("Error", errorMessage);
            }
        } catch (error) {
            console.error("Error creating tenant:", error);
            Alert.alert("Error", "Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loadingProperties) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={PRIMARY} />
                <Text style={styles.loadingText}>Loading properties...</Text>
            </View>
        );
    }

    if (properties.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>🏠</Text>
                <Text style={styles.emptyTitle}>No Properties Found</Text>
                <Text style={styles.emptyText}>
                    Please add a property first before adding tenants.
                </Text>
                <TouchableOpacity
                    style={styles.emptyButton}
                    onPress={() => navigation.navigate("AddPropertyFlow")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.emptyButtonText}>+ Add Property</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.wrapper}>
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Header Section */}
                <View style={styles.header}>
                    <Text style={styles.heading}>Add New Tenant</Text>
                    <Text style={styles.subheading}>Fill in the tenant details below</Text>
                </View>

                {/* Form Card */}
                <View style={styles.formCard}>
                    {/* Property Selection */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Select Property *</Text>
                        <View style={styles.pickerContainer}>
                            <Picker
                                selectedValue={selectedPropertyId}
                                onValueChange={(itemValue) => setSelectedPropertyId(itemValue)}
                                style={styles.picker}
                            >
                                {properties.map((property) => (
                                    <Picker.Item
                                        key={property.id}
                                        label={`${property.name} - ${property.address}`}
                                        value={property.id}
                                    />
                                ))}
                            </Picker>
                        </View>
                    </View>

                    {/* Full Name */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Full Name *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g., John Doe"
                            placeholderTextColor="#9CA3AF"
                            value={fullName}
                            onChangeText={setFullName}
                        />
                    </View>

                    {/* Phone */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Phone Number *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g., +91-9876543210"
                            placeholderTextColor="#9CA3AF"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                        />
                    </View>

                    {/* Email */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Email (Optional)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g., john@example.com"
                            placeholderTextColor="#9CA3AF"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* Start Date */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Start Date *</Text>
                        {Platform.OS === 'web' ? (
                            <TextInput
                                style={styles.input}
                                placeholder="YYYY-MM-DD"
                                placeholderTextColor="#9CA3AF"
                                value={startDate}
                                onChangeText={setStartDate}
                                type="date"
                            />
                        ) : (
                            <TouchableOpacity
                                onPress={() => {
                                    console.log("Start date picker opening...");
                                    setShowStartPicker(true);
                                }}
                                activeOpacity={0.7}
                            >
                                <View style={[styles.input, { justifyContent: 'center' }]}>
                                    <Text style={{ color: startDate ? TEXT_PRIMARY : "#9CA3AF", fontSize: 16 }}>
                                        {startDate ? startDate : "📅 Select start date"}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        )}
                    </View>

                    {/* End Date */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>End Date (Optional)</Text>
                        {Platform.OS === 'web' ? (
                            <TextInput
                                style={styles.input}
                                placeholder="YYYY-MM-DD"
                                placeholderTextColor="#9CA3AF"
                                value={endDate}
                                onChangeText={setEndDate}
                                type="date"
                            />
                        ) : (
                            <TouchableOpacity
                                onPress={() => {
                                    console.log("End date picker opening...");
                                    setShowEndPicker(true);
                                }}
                                activeOpacity={0.7}
                            >
                                <View style={[styles.input, { justifyContent: 'center' }]}>
                                    <Text style={{ color: endDate ? TEXT_PRIMARY : "#9CA3AF", fontSize: 16 }}>
                                        {endDate ? endDate : "📅 Select end date"}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        )}
                    </View>

                    {/* Rent Amount */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Monthly Rent *</Text>
                        <View style={styles.inputWithIcon}>
                            <Text style={styles.currencyIcon}>₹</Text>
                            <TextInput
                                style={styles.inputWithPrefix}
                                placeholder="15,000"
                                placeholderTextColor="#9CA3AF"
                                value={rentAmount}
                                onChangeText={setRentAmount}
                                keyboardType="numeric"
                            />
                        </View>
                    </View>

                    {/* Deposit Amount */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Deposit Amount (Optional)</Text>
                        <View style={styles.inputWithIcon}>
                            <Text style={styles.currencyIcon}>₹</Text>
                            <TextInput
                                style={styles.inputWithPrefix}
                                placeholder="30,000"
                                placeholderTextColor="#9CA3AF"
                                value={depositAmount}
                                onChangeText={setDepositAmount}
                                keyboardType="numeric"
                            />
                        </View>
                    </View>

                    {/* Additional Charges Section */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Additional Charges</Text>

                        {/* Maintenance Checkbox */}
                        <TouchableOpacity
                            style={styles.checkboxContainer}
                            onPress={() => setMaintenanceApplicable(!maintenanceApplicable)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.checkboxCard}>
                                <View style={styles.checkbox}>
                                    {maintenanceApplicable && <View style={styles.checkboxInner} />}
                                </View>
                                <View style={styles.checkboxTextContainer}>
                                    <Text style={styles.checkboxLabel}>🔧 Maintenance Charges</Text>
                                    <Text style={styles.checkboxDescription}>
                                        Tenant will pay property maintenance fees
                                    </Text>
                                </View>
                            </View>
                        </TouchableOpacity>

                        {/* Electricity Bill Checkbox */}
                        <TouchableOpacity
                            style={styles.checkboxContainer}
                            onPress={() => setElectricityBillApplicable(!electricityBillApplicable)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.checkboxCard}>
                                <View style={styles.checkbox}>
                                    {electricityBillApplicable && <View style={styles.checkboxInner} />}
                                </View>
                                <View style={styles.checkboxTextContainer}>
                                    <Text style={styles.checkboxLabel}>⚡ Electricity Bill</Text>
                                    <Text style={styles.checkboxDescription}>
                                        Tenant will pay electricity charges
                                    </Text>
                                </View>
                            </View>
                        </TouchableOpacity>

                        {/* WiFi Bill Checkbox */}
                        <TouchableOpacity
                            style={styles.checkboxContainer}
                            onPress={() => setWifiBillApplicable(!wifiBillApplicable)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.checkboxCard}>
                                <View style={styles.checkbox}>
                                    {wifiBillApplicable && <View style={styles.checkboxInner} />}
                                </View>
                                <View style={styles.checkboxTextContainer}>
                                    <Text style={styles.checkboxLabel}>📶 WiFi Bill</Text>
                                    <Text style={styles.checkboxDescription}>
                                        Tenant will pay internet/WiFi charges
                                    </Text>
                                </View>
                            </View>
                        </TouchableOpacity>

                        {/* Utility Bill Checkbox */}
                        <TouchableOpacity
                            style={styles.checkboxContainer}
                            onPress={() => setUtilityBillApplicable(!utilityBillApplicable)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.checkboxCard}>
                                <View style={styles.checkbox}>
                                    {utilityBillApplicable && <View style={styles.checkboxInner} />}
                                </View>
                                <View style={styles.checkboxTextContainer}>
                                    <Text style={styles.checkboxLabel}>💧 Other Utility Bills</Text>
                                    <Text style={styles.checkboxDescription}>
                                        Tenant will pay water, gas, or other utility charges
                                    </Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {/* Date Pickers - Only for iOS/Android */}
            {Platform.OS !== 'web' && showStartPicker && Platform.OS === 'android' && (
                <DateTimePicker
                    value={startDate ? new Date(startDate) : new Date()}
                    mode="date"
                    display="default"
                    onChange={(event: any, selectedDate?: Date) => {
                        console.log("Android Start Date onChange:", event.type, selectedDate);
                        setShowStartPicker(false);
                        if (selectedDate && event.type !== 'dismissed') {
                            const formatted = selectedDate.toISOString().split("T")[0];
                            setStartDate(formatted);
                        }
                    }}
                />
            )}
            {Platform.OS !== 'web' && showStartPicker && Platform.OS === 'ios' && (
                <DateTimePicker
                    value={startDate ? new Date(startDate) : new Date()}
                    mode="date"
                    display="spinner"
                    onChange={(event: any, selectedDate?: Date) => {
                        console.log("iOS Start Date onChange:", selectedDate);
                        if (selectedDate) {
                            const formatted = selectedDate.toISOString().split("T")[0];
                            setStartDate(formatted);
                        }
                        setShowStartPicker(false);
                    }}
                />
            )}

            {Platform.OS !== 'web' && showEndPicker && Platform.OS === 'android' && (
                <DateTimePicker
                    value={endDate ? new Date(endDate) : new Date()}
                    mode="date"
                    display="default"
                    onChange={(event: any, selectedDate?: Date) => {
                        console.log("Android End Date onChange:", event.type, selectedDate);
                        setShowEndPicker(false);
                        if (selectedDate && event.type !== 'dismissed') {
                            const formatted = selectedDate.toISOString().split("T")[0];
                            setEndDate(formatted);
                        }
                    }}
                />
            )}
            {Platform.OS !== 'web' && showEndPicker && Platform.OS === 'ios' && (
                <DateTimePicker
                    value={endDate ? new Date(endDate) : new Date()}
                    mode="date"
                    display="spinner"
                    onChange={(event: any, selectedDate?: Date) => {
                        console.log("iOS End Date onChange:", selectedDate);
                        if (selectedDate) {
                            const formatted = selectedDate.toISOString().split("T")[0];
                            setEndDate(formatted);
                        }
                        setShowEndPicker(false);
                    }}
                />
            )}

            {/* Fixed Bottom Button */}
            <View style={styles.bottomContainer}>
                <TouchableOpacity
                    style={[styles.submitButton, submitting && styles.submitButtonDisabled]}
                    onPress={handleSubmit}
                    activeOpacity={0.8}
                    disabled={submitting}
                >
                    {submitting ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.submitButtonText}>Add Tenant ✓</Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const PRIMARY = "#3B82F6";
const SUCCESS = "#10B981";
const TEXT_PRIMARY = "#111827";
const TEXT_SECONDARY = "#6B7280";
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
        paddingBottom: 100,
    },

    // Loading State
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: BACKGROUND,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: TEXT_SECONDARY,
        fontWeight: "500",
    },

    // Empty State
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: BACKGROUND,
        padding: 40,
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
    emptyText: {
        fontSize: 16,
        color: TEXT_SECONDARY,
        textAlign: "center",
        marginBottom: 24,
    },
    emptyButton: {
        backgroundColor: PRIMARY,
        paddingVertical: 16,
        paddingHorizontal: 32,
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
    emptyButtonText: {
        color: "#fff",
        fontSize: 17,
        fontWeight: "700",
    },

    // Header Styles
    header: {
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 20,
        backgroundColor: "#fff",
    },
    heading: {
        fontSize: 28,
        fontWeight: "800",
        color: TEXT_PRIMARY,
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subheading: {
        fontSize: 16,
        color: TEXT_SECONDARY,
        fontWeight: "400",
    },

    // Form Card
    formCard: {
        backgroundColor: "#fff",
        marginTop: 12,
        paddingHorizontal: 24,
        paddingVertical: 24,
    },

    // Field Container
    fieldContainer: {
        marginBottom: 28,
    },
    label: {
        fontSize: 16,
        fontWeight: "700",
        color: TEXT_PRIMARY,
        marginBottom: 10,
        letterSpacing: -0.2,
    },
    helperText: {
        fontSize: 13,
        color: TEXT_SECONDARY,
        marginTop: -6,
        marginBottom: 12,
    },

    // Input Styles
    input: {
        borderWidth: 2,
        borderColor: BORDER_COLOR,
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: TEXT_PRIMARY,
        backgroundColor: "#fff",
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 2,
            },
            android: {
                elevation: 1,
            },
        }),
    },
    inputWithIcon: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 2,
        borderColor: BORDER_COLOR,
        borderRadius: 12,
        backgroundColor: "#fff",
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 2,
            },
            android: {
                elevation: 1,
            },
        }),
    },
    currencyIcon: {
        fontSize: 18,
        fontWeight: "700",
        color: TEXT_SECONDARY,
        paddingLeft: 16,
        paddingRight: 8,
    },
    inputWithPrefix: {
        flex: 1,
        padding: 16,
        paddingLeft: 0,
        fontSize: 16,
        color: TEXT_PRIMARY,
    },

    // Picker Styles
    pickerContainer: {
        borderWidth: 2,
        borderColor: BORDER_COLOR,
        borderRadius: 12,
        backgroundColor: "#fff",
        overflow: "hidden",
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 2,
            },
            android: {
                elevation: 1,
            },
        }),
    },
    picker: {
        height: 50,
        color: TEXT_PRIMARY,
    },
    pickerText: {
        fontSize: 16,
        color: TEXT_PRIMARY,
    },

    // Checkbox Styles
    checkboxContainer: {
        marginBottom: 12,
    },
    checkboxCard: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#F9FAFB",
        padding: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: "#E5E7EB",
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: BORDER_COLOR,
        marginRight: 12,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 2,
    },
    checkboxInner: {
        width: 14,
        height: 14,
        borderRadius: 3,
        backgroundColor: PRIMARY,
    },
    checkboxTextContainer: {
        flex: 1,
    },
    checkboxLabel: {
        fontSize: 16,
        color: TEXT_PRIMARY,
        fontWeight: "600",
        marginBottom: 4,
    },
    checkboxDescription: {
        fontSize: 13,
        color: TEXT_SECONDARY,
        lineHeight: 18,
    },

    // Bottom Container
    bottomContainer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        paddingHorizontal: 24,
        paddingVertical: 16,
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
    submitButton: {
        backgroundColor: SUCCESS,
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        ...Platform.select({
            ios: {
                shadowColor: SUCCESS,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    submitButtonDisabled: {
        opacity: 0.6,
    },
    submitButtonText: {
        color: "#fff",
        fontSize: 17,
        fontWeight: "700",
        letterSpacing: 0.3,
    },
});
