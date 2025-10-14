import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

const API_BASE = "http://localhost:5000";

export default function OtpVerification() {
  const router = useRouter();
  const { email, isSignup } = useLocalSearchParams<{ email: string; isSignup: string }>();
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleVerify = async () => {
    try {
      const res = await fetch(`${API_BASE}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();

      if (data.success) {
        if (isSignup === "true") {
          router.replace(`/screens/Registration?email=${encodeURIComponent(email)}`);
        } else {
          router.replace("/screens/Dashboard");
        }
      } else {
        Alert.alert("❌ Failed", data.message || "Invalid OTP");
      }
    } catch (err) {
      Alert.alert("Network Error", "Failed to connect to server");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
        Verification
      </Text>
      <Text style={{ fontSize: 16, textAlign: "center", marginBottom: 30 }}>
        Enter the code we just sent to {"\n"} {email}
      </Text>

      <TextInput
        style={{
          width: "80%",
          height: 50,
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 8,
          textAlign: "center",
          fontSize: 18,
          marginBottom: 15,
        }}
        placeholder="Enter OTP"
        keyboardType="number-pad"
        value={otp}
        onChangeText={setOtp}
      />

      <Text style={{ color: "#2C6E49", marginBottom: 30 }}>
        Resend code in 00:{timer < 10 ? `0${timer}` : timer}
      </Text>

      <TouchableOpacity
        style={{
          width: "80%",
          height: 50,
          backgroundColor: "#22c55e",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 8,
        }}
        onPress={handleVerify}
      >
        <Text style={{ color: "#fffff", fontSize: 16, fontWeight: "bold" }}>
          Verify
        </Text>
      </TouchableOpacity>
    </View>
  );
}
