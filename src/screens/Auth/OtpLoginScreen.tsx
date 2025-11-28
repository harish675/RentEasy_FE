import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { verifyOtp,loginUser  } from "../../apis/auth";
import { useAuthStore } from "../../store/authStore";

export default function OtpLoginScreen({ route, navigation }) {
  const phone = route.params?.phoneNumber;
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);

  const login = useAuthStore((state) => state.login);

  const inputs = useRef<TextInput[]>([]);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (text: string, index: number) => {
    const updated = [...otp];
    updated[index] = text;
    setOtp(updated);

    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleVerify = async () => {
    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      alert("Please enter 6-digit OTP");
      return;
    }

    try {
      // 1. Verify OTP
      const res1 = await verifyOtp(phone, finalOtp);
      if (res1.status !== 200) {
        alert("OTP verification failed");
        return;
      }

      // 2. Login Now
      const res2 = await loginUser(phone ,finalOtp);
      console.log("login_endpoint_response::::::::::::",res2)
      if (res2.access_token) {
        login(res2.access_token); // STORE TOKEN + SET LOGGED IN
        return; // MOVE TO HOME
      }
    } catch (err) {
      console.log("OTP ERROR →", err);
      alert("Something went wrong");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.sheet}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>Sent to +91 {phone}</Text>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.changeText}>Change number</Text>
        </TouchableOpacity>

        <View style={styles.otpContainer}>
          {otp.map((digit, i) => (
            <TextInput
              key={i}
              ref={(ref) => (inputs.current[i] = ref!)}
              style={styles.otpBox}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(txt) => handleChange(txt, i)}
            />
          ))}
        </View>

        {timer > 0 ? (
          <Text style={styles.timerText}>Resend OTP in {timer}s</Text>
        ) : (
          <TouchableOpacity onPress={() => setTimer(30)}>
            <Text style={styles.resendText}>Resend OTP</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.verifyBtn} onPress={handleVerify}>
          <Text style={styles.verifyText}>Verify</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#00000050",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "white",
    padding: 25,
    paddingTop: 40,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: "55%",
  },
  title: { fontSize: 28, fontWeight: "700" },
  subtitle: { color: "#666", marginBottom: 10 },
  changeText: { color: "#4A4BFF", marginBottom: 25 },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  otpBox: {
    width: 45,
    height: 55,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    textAlign: "center",
    fontSize: 22,
    fontWeight: "700",
  },
  timerText: { textAlign: "center", color: "#444", marginBottom: 15 },
  resendText: { textAlign: "center", color: "#4A4BFF", marginBottom: 15 },
  verifyBtn: {
    backgroundColor: "#4A4BFF",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  verifyText: { color: "white", fontSize: 18, fontWeight: "700" },
});
