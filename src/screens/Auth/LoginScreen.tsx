import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  TextInput,
} from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";

import { sendOtp } from "../../apis/auth";

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (phone.length !== 10) return;
    const formattedPhone = `+91${phone}`;
    setLoading(true);
    const res = await sendOtp(formattedPhone);
    console.log("api_response:::::::::::::::::::::",res)
    setLoading(false);

    if (!res || res.status !== 200) {
      alert("Failed to send OTP");
      return;
    }
    navigation.navigate("OtpLoginScreen", { phoneNumber: formattedPhone });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Welcome to RentEasy</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      <View style={styles.inputBox}>
        <Ionicons name="call-outline" size={22} color="#4A4BFF" />
        <TextInput
          style={styles.input}
          placeholder="Enter Mobile Number"
          keyboardType="phone-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      <TouchableOpacity
        style={[
          styles.continueBtn,
          { opacity: phone.length === 10 ? 1 : 0.5 },
        ]}
        disabled={loading || phone.length !== 10}
        onPress={handleContinue}
      >
        <Text style={styles.continueText}>
          {loading ? "Sending..." : "Continue"}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 30,
    justifyContent: "center",
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 40,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 15,
    borderRadius: 12,
    height: 55,
  },
  input: {
    marginLeft: 10,
    fontSize: 16,
    flex: 1,
  },
  continueBtn: {
    backgroundColor: "#4A4BFF",
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },
  continueText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});