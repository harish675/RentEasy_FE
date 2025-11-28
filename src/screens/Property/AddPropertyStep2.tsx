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

export default function AddPropertyStep2({ navigation, route }: any) {
  const prevData = route.params?.formData || {};

  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");
  const [flatNumber, setFlatNumber] = useState("");

  const handleNext = () => {
    const due = Number(dueDate);

    if (dueDate && !(due >= 1 && due <= 28)) {
      alert("Due date must be between 1 and 28");
      return;
    }

    navigation.navigate("AddStep3", {
      formData: {
        ...prevData,
        due_date: dueDate ? Number(dueDate) : null,
        notes: notes || null,
        flat_number: flatNumber ? Number(flatNumber) : null,
      },
    });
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
          <Text style={styles.stepIndicator}>Step 2 of 4</Text>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "50%" }]} />
            </View>
          </View>
          <Text style={styles.heading}>Additional Details</Text>
          <Text style={styles.subheading}>
            Optional information to help manage your property
          </Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          {/* Due Date */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Monthly Rent Due Date</Text>
            <Text style={styles.helperText}>
              Enter a day between 1-28 of each month
            </Text>
            <View style={styles.inputWithIcon}>
              <Text style={styles.dayIcon}>📅</Text>
              <TextInput
                style={styles.inputWithPrefix}
                keyboardType="numeric"
                placeholder="e.g., 5"
                placeholderTextColor="#9CA3AF"
                value={dueDate}
                maxLength={2}
                onChangeText={setDueDate}
              />
              <Text style={styles.suffixText}>of every month</Text>
            </View>
          </View>

          {/* Flat Number */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Flat/Unit Number</Text>
            <Text style={styles.helperText}>Optional - if applicable</Text>
            <View style={styles.inputWithIcon}>
              <Text style={styles.dayIcon}>🏠</Text>
              <TextInput
                style={styles.inputWithPrefix}
                keyboardType="numeric"
                placeholder="e.g., 101"
                placeholderTextColor="#9CA3AF"
                value={flatNumber}
                onChangeText={setFlatNumber}
              />
            </View>
          </View>

          {/* Notes */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Additional Notes</Text>
            <Text style={styles.helperText}>
              Any special instructions or information
            </Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="e.g., Property has parking space, near metro station..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              value={notes}
              onChangeText={setNotes}
            />
          </View>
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
    height: 120,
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
  dayIcon: {
    fontSize: 18,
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
  suffixText: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    paddingRight: 16,
    fontWeight: "500",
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
