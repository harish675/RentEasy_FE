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

export default function AddPropertyStep1({ navigation }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [monthlyRent, setMonthlyRent] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [preferences, setPreferences] = useState<string[]>([]);

  const propertyTypes = [
    { value: "SEMI_FURNISHED", label: "Semi Furnished" },
    { value: "UNFURNISHED", label: "Unfurnished" },
    { value: "FULLY_FURNISHED", label: "Fully Furnished" },
  ];

  const preferenceOptions = [
    { value: "FAMILY", label: "Family", icon: "👨‍👩‍👧" },
    { value: "FEMALE", label: "Female", icon: "👩" },
    { value: "BACHELORS", label: "Bachelors", icon: "👨" },
    { value: "COMPANY", label: "Company", icon: "🏢" },
  ];

  const togglePreference = (item: string) => {
    if (preferences.includes(item)) {
      setPreferences(preferences.filter((i) => i !== item));
    } else {
      setPreferences([...preferences, item]);
    }
  };

  const handleNext = () => {
    if (!name || !address || !monthlyRent || !propertyType) {
      alert("Please fill all required fields");
      return;
    }

    navigation.navigate("AddStep2", {
      formData: {
        name,
        address,
        monthly_rent: Number(monthlyRent),
        type_of_property: propertyType,
        preference: preferences,
      },
    });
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
          <Text style={styles.stepIndicator}>Step 1 of 4</Text>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "25%" }]} />
            </View>
          </View>
          <Text style={styles.heading}>Basic Property Details</Text>
          <Text style={styles.subheading}>Let's start with the essentials</Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          {/* Property Name */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Property Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Sunrise Apartments"
              placeholderTextColor="#9CA3AF"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Address */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Property Address *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Enter complete address with landmarks"
              placeholderTextColor="#9CA3AF"
              value={address}
              onChangeText={setAddress}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Monthly Rent */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Monthly Rent *</Text>
            <View style={styles.inputWithIcon}>
              <Text style={styles.currencyIcon}>₹</Text>
              <TextInput
                style={styles.inputWithPrefix}
                placeholder="15,000"
                placeholderTextColor="#9CA3AF"
                value={monthlyRent}
                onChangeText={setMonthlyRent}
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Property Type */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Furnishing Type *</Text>
            <View style={styles.radioGroup}>
              {propertyTypes.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={[
                    styles.radioButton,
                    propertyType === item.value && styles.radioButtonSelected,
                  ]}
                  onPress={() => setPropertyType(item.value)}
                  activeOpacity={0.7}
                >
                  <View style={styles.radioCircle}>
                    {propertyType === item.value && (
                      <View style={styles.radioCircleInner} />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.radioText,
                      propertyType === item.value && styles.radioTextSelected,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Tenant Preferences */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Tenant Preference</Text>
            <Text style={styles.helperText}>Select all that apply</Text>
            <View style={styles.chipContainer}>
              {preferenceOptions.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={[
                    styles.chip,
                    preferences.includes(item.value) && styles.chipSelected,
                  ]}
                  onPress={() => togglePreference(item.value)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.chipIcon}>{item.icon}</Text>
                  <Text
                    style={[
                      styles.chipText,
                      preferences.includes(item.value) && styles.chipTextSelected,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text style={styles.nextButtonText}>Continue to Amenities</Text>
          <Text style={styles.nextButtonArrow}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const PRIMARY = "#3B82F6";
const PRIMARY_DARK = "#2563EB";
const PRIMARY_LIGHT = "#DBEAFE";
const SECONDARY = "#10B981";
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
  textArea: {
    height: 100,
    paddingTop: 16,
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

  // Radio Group
  radioGroup: {
    gap: 12,
  },
  radioButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 2,
    borderColor: BORDER_COLOR,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  radioButtonSelected: {
    borderColor: PRIMARY,
    backgroundColor: PRIMARY_LIGHT,
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: BORDER_COLOR,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  radioCircleInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: PRIMARY,
  },
  radioText: {
    fontSize: 16,
    fontWeight: "600",
    color: TEXT_SECONDARY,
  },
  radioTextSelected: {
    color: PRIMARY_DARK,
    fontWeight: "700",
  },

  // Chip Container
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderWidth: 2,
    borderColor: BORDER_COLOR,
    borderRadius: 24,
    backgroundColor: "#fff",
    gap: 8,
  },
  chipSelected: {
    borderColor: PRIMARY,
    backgroundColor: PRIMARY,
  },
  chipIcon: {
    fontSize: 18,
  },
  chipText: {
    fontSize: 15,
    fontWeight: "600",
    color: TEXT_PRIMARY,
  },
  chipTextSelected: {
    color: "#fff",
    fontWeight: "700",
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
  nextButton: {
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
