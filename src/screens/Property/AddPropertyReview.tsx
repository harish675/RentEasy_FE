import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  Alert,
  ToastAndroid,
  ActivityIndicator,
} from "react-native";
import { createProperty, PropertyPayload } from "../../apis/property";

export default function ReviewSubmitScreen({ route, navigation }: any) {
  const data = route.params?.formData || {};
  const [isSubmitting, setIsSubmitting] = useState(false);

  const showToast = (message: string) => {
    if (Platform.OS === "android") {
      ToastAndroid.show(message, ToastAndroid.LONG);
    } else {
      Alert.alert("Success", message);
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting) return; // Prevent duplicate submissions

    try {
      setIsSubmitting(true);

      // Transform the data to match API payload
      const payload: PropertyPayload = {
        name: data.name,
        address: data.address,
        monthly_rent: Number(data.monthly_rent),
        type_of_property: data.type_of_property,
        preference: Array.isArray(data.preference)
          ? data.preference[0]
          : data.preference, // Take first preference if array
        due_date: data.due_date ? Number(data.due_date) : null,
        notes: data.notes || null,
        image_url: data.image_url || [],
        maintenance_amount: data.maintenance_amount
          ? Number(data.maintenance_amount)
          : null,
        deposit_amount: data.deposit_amount
          ? Number(data.deposit_amount)
          : null,
        electricity_bill: data.electricity_bill
          ? Number(data.electricity_bill)
          : null,
        wifi_bill: data.wifi_bill ? Number(data.wifi_bill) : null,
        other_utility_amount: data.other_utility_amount
          ? Number(data.other_utility_amount)
          : null,
        flat_number: data.flat_number ? Number(data.flat_number) : null,
      };

      const response = await createProperty(payload);

      if (response && response.status === 200) {
        showToast("Property created successfully! 🎉");
        // Navigate to Home screen
        navigation.navigate("Home");
      } else {
        Alert.alert(
          "Error",
          response?.message || "Failed to create property. Please try again."
        );
      }
    } catch (err) {
      console.log("Submit error:", err);
      Alert.alert("Error", "Failed to submit property. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (step: string) => {
    navigation.navigate(step, { formData: data });
  };

  const InfoRow = ({ label, value }: { label: string; value: any }) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || "Not provided"}</Text>
    </View>
  );

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.stepIndicator}>Final Step</Text>
          <Text style={styles.heading}>Review & Submit</Text>
          <Text style={styles.subheading}>
            Please review all details before submitting
          </Text>
        </View>

        {/* Basic Details Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>📋 Basic Details</Text>
            </View>
            <TouchableOpacity
              onPress={() => handleEdit("AddPropertyStep1")}
              style={styles.editButton}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <InfoRow label="Property Name" value={data.name} />
          <InfoRow label="Address" value={data.address} />
          <InfoRow label="Monthly Rent" value={`₹${data.monthly_rent}`} />
          <InfoRow
            label="Furnishing Type"
            value={data.type_of_property?.replace(/_/g, " ")}
          />
          <InfoRow
            label="Tenant Preference"
            value={data.preference?.join(", ")}
          />
        </View>

        {/* Additional Details Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📝 Additional Details</Text>
            <TouchableOpacity
              onPress={() => handleEdit("AddPropertyStep2")}
              style={styles.editButton}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <InfoRow
            label="Due Date"
            value={data.due_date ? `${data.due_date} of every month` : null}
          />
          <InfoRow label="Flat Number" value={data.flat_number} />
          <InfoRow label="Notes" value={data.notes} />
        </View>

        {/* Bills & Utilities Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>💰 Bills & Utilities</Text>
            <TouchableOpacity
              onPress={() => handleEdit("AddPropertyStep3")}
              style={styles.editButton}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <InfoRow
            label="Maintenance"
            value={data.maintenance_amount ? `₹${data.maintenance_amount}` : null}
          />
          <InfoRow
            label="Security Deposit"
            value={data.deposit_amount ? `₹${data.deposit_amount}` : null}
          />
          <InfoRow
            label="Electricity Bill"
            value={data.electricity_bill ? `₹${data.electricity_bill}` : null}
          />
          <InfoRow
            label="WiFi Bill"
            value={data.wifi_bill ? `₹${data.wifi_bill}` : null}
          />
          <InfoRow
            label="Other Utilities"
            value={
              data.other_utility_amount ? `₹${data.other_utility_amount}` : null
            }
          />
        </View>

        {/* Images Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📸 Property Images</Text>
            <TouchableOpacity
              onPress={() => handleEdit("AddPropertyStep4")}
              style={styles.editButton}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>

          {data.image_url && data.image_url.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.imageScrollView}
            >
              {data.image_url.map((img: string, index: number) => (
                <View key={index} style={styles.imageContainer}>
                  <Image source={{ uri: img }} style={styles.previewImage} />
                  <View style={styles.imageNumberBadge}>
                    <Text style={styles.imageNumberText}>{index + 1}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          ) : (
            <Text style={styles.noDataText}>No images uploaded</Text>
          )}
        </View>
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[
            styles.submitButton,
            isSubmitting && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          activeOpacity={0.8}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <ActivityIndicator color="#fff" size="small" />
              <Text style={styles.submitButtonText}>Submitting...</Text>
            </>
          ) : (
            <>
              <Text style={styles.submitButtonIcon}>✓</Text>
              <Text style={styles.submitButtonText}>Submit Property</Text>
            </>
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

  // Header Styles
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  stepIndicator: {
    fontSize: 14,
    fontWeight: "600",
    color: SUCCESS,
    marginBottom: 12,
    letterSpacing: 0.5,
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

  // Section Styles
  section: {
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingVertical: 20,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: BORDER_COLOR,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: TEXT_PRIMARY,
    letterSpacing: -0.3,
  },
  editButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: PRIMARY,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
  },

  // Info Row
  infoRow: {
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: TEXT_SECONDARY,
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    color: TEXT_PRIMARY,
    lineHeight: 22,
  },
  noDataText: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    fontStyle: "italic",
  },

  // Images
  imageScrollView: {
    marginTop: 8,
  },
  imageContainer: {
    marginRight: 12,
    position: "relative",
  },
  previewImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: BACKGROUND,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  imageNumberBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  imageNumberText: {
    color: "#fff",
    fontSize: 12,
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
  submitButton: {
    backgroundColor: SUCCESS,
    paddingVertical: 18,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    ...Platform.select({
      ios: {
        shadowColor: SUCCESS,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  submitButtonDisabled: {
    backgroundColor: "#9CA3AF",
    opacity: 0.7,
  },
  submitButtonIcon: {
    fontSize: 24,
    color: "#fff",
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
