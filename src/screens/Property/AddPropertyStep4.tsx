import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function AddPropertyStep4({ navigation, route }: any) {
  const prevData = route.params?.formData || {};
  const [images, setImages] = useState<string[]>([]);

  // Select images
  const pickImage = async () => {
    if (images.length >= 5) {
      Alert.alert("Limit reached", "You can upload up to 5 images only.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsMultipleSelection: false,
    });

    if (!result.canceled) {
      setImages((prev) => [...prev, result.assets[0].uri]);
    }
  };

  // Remove image
  const removeImage = (index: number) => {
    const updated = [...images];
    updated.splice(index, 1);
    setImages(updated);
  };

  const handleNext = () => {
    // Images are optional - proceed to review with or without images
    navigation.navigate("AddReview", {
      formData: { ...prevData, image_url: images },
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
          <Text style={styles.stepIndicator}>Step 4 of 4</Text>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "100%" }]} />
            </View>
          </View>
          <Text style={styles.heading}>Property Images</Text>
          <Text style={styles.subheading}>
            Upload 1-5 high-quality images (optional)
          </Text>
        </View>

        {/* Upload Card */}
        <View style={styles.uploadCard}>
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={pickImage}
            activeOpacity={0.7}
          >
            <View style={styles.uploadIconContainer}>
              <Text style={styles.uploadIcon}>📸</Text>
            </View>
            <Text style={styles.uploadButtonText}>Add Image</Text>
            <Text style={styles.uploadButtonSubtext}>
              {images.length}/5 images uploaded
            </Text>
          </TouchableOpacity>

          {/* Image Gallery */}
          {images.length > 0 && (
            <View style={styles.galleryContainer}>
              <Text style={styles.galleryTitle}>Uploaded Images</Text>
              <View style={styles.imageGrid}>
                {images.map((uri, index) => (
                  <View key={index} style={styles.imageCard}>
                    <Image source={{ uri }} style={styles.imagePreview} />
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => removeImage(index)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.removeIcon}>✕</Text>
                    </TouchableOpacity>
                    <View style={styles.imageNumber}>
                      <Text style={styles.imageNumberText}>{index + 1}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Helper Text */}
          <View style={styles.helperContainer}>
            <Text style={styles.helperIcon}>💡</Text>
            <View style={styles.helperTextContainer}>
              <Text style={styles.helperTitle}>Tips for great photos:</Text>
              <Text style={styles.helperText}>
                • Use natural lighting{"\n"}• Show different angles of the
                property{"\n"}• Include key features and amenities
              </Text>
            </View>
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
          <Text style={styles.nextButtonText}>Review & Submit</Text>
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
const SUCCESS = "#10B981";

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
    backgroundColor: SUCCESS,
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

  // Upload Card
  uploadCard: {
    backgroundColor: "#fff",
    marginTop: 12,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },

  // Upload Button
  uploadButton: {
    borderWidth: 2,
    borderColor: PRIMARY,
    borderStyle: "dashed",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    backgroundColor: PRIMARY_LIGHT,
  },
  uploadIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: PRIMARY,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  uploadIcon: {
    fontSize: 32,
  },
  uploadButtonText: {
    fontSize: 18,
    fontWeight: "700",
    color: PRIMARY_DARK,
    marginBottom: 4,
  },
  uploadButtonSubtext: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    fontWeight: "500",
  },

  // Gallery
  galleryContainer: {
    marginTop: 32,
  },
  galleryTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: TEXT_PRIMARY,
    marginBottom: 16,
    letterSpacing: -0.2,
  },
  imageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  imageCard: {
    width: "48%",
    aspectRatio: 1,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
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
  imagePreview: {
    width: "100%",
    height: "100%",
  },
  removeButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#EF4444",
    borderRadius: 16,
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  removeIcon: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  imageNumber: {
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

  // Helper
  helperContainer: {
    flexDirection: "row",
    marginTop: 24,
    padding: 16,
    backgroundColor: "#FEF3C7",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FCD34D",
  },
  helperIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  helperTextContainer: {
    flex: 1,
  },
  helperTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#92400E",
    marginBottom: 6,
  },
  helperText: {
    fontSize: 13,
    color: "#78350F",
    lineHeight: 20,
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
    backgroundColor: SUCCESS,
    paddingVertical: 18,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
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
  nextButtonDisabled: {
    backgroundColor: "#9CA3AF",
    ...Platform.select({
      ios: {
        shadowColor: "#9CA3AF",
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
