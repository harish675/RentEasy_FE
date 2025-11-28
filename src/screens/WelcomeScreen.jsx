import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Icon */}
      <View style={styles.iconWrapper}>
        <Ionicons name="home-outline" size={80} color="white" />
      </View>

      {/* Title */}
      <Text style={styles.title}>RentEasy</Text>
      <Text style={styles.register}>®</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>Simplify Your</Text>
      <Text style={styles.subtitle}>Rental Management</Text>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4A4BFF", // Solid blue background
    alignItems: "center",
    justifyContent: "center",
  },

  iconWrapper: {
    marginBottom: 40,
  },

  title: {
    fontSize: 48,
    fontWeight: "800",
    color: "white",
  },

  register: {
    color: "white",
    fontSize: 14,
    marginTop: -34,
    marginLeft: 160,
  },

  subtitle: {
    fontSize: 20,
    color: "white",
    marginTop: 10,
  },

  button: {
    marginTop: 60,
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 30,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
