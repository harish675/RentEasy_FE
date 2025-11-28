import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native";

export default function AddPropertyStep3({ navigation, route }: any) {
  const prevData = route.params?.formData || {};

  const [form, setForm] = useState({
    maintenance_amount: "",
    deposit_amount: "",
    electricity_bill: "",
    wifi_bill: "",
    other_utility_amount: "",
  });

  const billFields = [
    {
      key: "maintenance_amount",
      label: "Maintenance Amount",
      icon: "🔧",
      placeholder: "e.g., 2,000",
      helper: "Monthly maintenance charges",
    },
    {
      key: "deposit_amount",
      label: "Security Deposit",
      icon: "🔒",
      placeholder: "e.g., 50,000",
      helper: "One-time refundable deposit",
    },
    {
      key: "electricity_bill",
      label: "Electricity Bill",
      icon: "⚡",
      placeholder: "e.g., 1,500",
      helper: "Average monthly electricity cost",
    },
    {
      key: "wifi_bill",
      label: "WiFi/Internet Bill",
      icon: "📶",
      placeholder: "e.g., 800",
      helper: "Monthly internet charges",
    },
    {
      key: "other_utility_amount",
      label: "Other Utilities",
      icon: "💧",
      placeholder: "e.g., 500",
      helper: "Water, gas, or other utilities",
    },
  ];

  const handleChange = (key: string, value: string) => {
    if (/^\d*$/.test(value)) {
      setForm({ ...form, [key]: value });
    }
  };

  const handleNext = () => {
    const finalPayload = {
      ...prevData,
      ...form,
      maintenance_amount: form.maintenance_amount
        ? Number(form.maintenance_amount)
        : null,
      deposit_amount: form.deposit_amount
        ? Number(form.deposit_amount)
        : null,
      electricity_bill: form.electricity_bill
        ? Number(form.electricity_bill)
        : null,
      wifi_bill: form.wifi_bill ? Number(form.wifi_bill) : null,
      other_utility_amount: form.other_utility_amount
        ? Number(form.other_utility_amount)
        : null,
    };

    navigation.navigate("AddStep4", { formData: finalPayload });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.stepIndicator}>Step 3 of 4</Text>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "75%" }]} />
            </View>
          </View>
          <Text style={styles.heading}>Bills & Utilities</Text>
          <Text style={styles.subheading}>
            Optional billing and deposit information
          </Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          {billFields.map((field) => (
            <View key={field.key} style={styles.fieldContainer}>
              <Text style={styles.label}>{field.label}</Text>
              <Text style={styles.helperText}>{field.helper}</Text>
              <View style={styles.inputWithIcon}>
                <Text style={styles.currencyIcon}>₹</Text>
                <Text style={styles.iconEmoji}>{field.icon}</Text>
                <TextInput
                  style={styles.inputWithPrefix}
                  keyboardType="number-pad"
                  placeholder={field.placeholder}
                  placeholderTextColor="#9CA3AF"
                  value={form[field.key as keyof typeof form]}
                  onChangeText={(v) => handleChange(field.key, v)}
                />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Fixed Bottom Buttons */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          activeOpacity={0.7}
        >
          <Text style={styles.backButtonArrow}>←</Text>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text style={styles.nextButtonText}>Continue to Images</Text>
          <Text style={styles.nextButtonArrow}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const PRIMARY = "#3B82F6";
const PRIMARY_DARK = "#2563EB";
const PRIMARY_LIGHT = "#DBEAFE";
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

  // Header Styles
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    backgroundColor: "#fff",
  },
  stepIndicator: {
    fontSize: 14,
    fontWeight: "600",
    color: PRIMARY,
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  progressBarContainer: {
    marginBottom: 20,
  },
  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: PRIMARY,
    borderRadius: 10,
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
    paddingRight: 4,
  },
  iconEmoji: {
    fontSize: 18,
    paddingRight: 8,
  },
  inputWithPrefix: {
    flex: 1,
    padding: 16,
    paddingLeft: 0,
    fontSize: 16,
    color: TEXT_PRIMARY,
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
    flexDirection: "row",
    gap: 12,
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
  backButton: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 2,
    borderColor: PRIMARY,
    backgroundColor: "#fff",
  },
  backButtonText: {
    color: PRIMARY,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  backButtonArrow: {
    color: PRIMARY,
    fontSize: 20,
    fontWeight: "700",
  },
  nextButton: {
    flex: 2,
    backgroundColor: PRIMARY,
    paddingVertical: 18,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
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
  nextButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  nextButtonArrow: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
});
