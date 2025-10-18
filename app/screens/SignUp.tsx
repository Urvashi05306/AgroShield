import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  Text, TextInput, TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");
const API_BASE = "http://localhost:5000";

export default function SignUp() {
  const [email, setEmail] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (emailError) {
      setEmailError("");
    }
  };

  const handleSendOtp = async () => {
    if (!email.trim()) {
      setEmailError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setEmailError("");

    try {
      const res = await fetch(`${API_BASE}/signup-send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (data.success) {
        router.push(`/screens/OtpVerification?email=${email}&isSignup=true`);
      } else {
        Alert.alert("❌ Error", data.message);
      }
    } catch (err) {
      Alert.alert("Network Error", "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView 
        contentContainerStyle={{ 
          flexGrow: 1,
          backgroundColor: "#fff",
          paddingBottom: 70,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ 
          width: '100%', 
          height: height * 0.5,
          backgroundColor: '#fff'
        }}>
          <Image
            source={require("../../assets/images/login_img.png")}
            style={{
              width: '100%',
              height: '100%',
              resizeMode: "cover",
            }}
          />
        </View>

        <View style={{ 
          flex: 1, 
          backgroundColor: "#fff",
          marginTop: -20,
          paddingTop: 20
        }}>
          <View style={{ width: '100%', marginBottom: 20 }}>
            <View style={{ 
              flexDirection: "row", 
              justifyContent: "flex-start",
              paddingHorizontal: 20,
              borderBottomWidth: 1,
              borderBottomColor: "#ddd"
            }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "500",
                  color: "#888",
                  marginRight: 30,
                  paddingBottom: 10,
                }}
                onPress={() => router.replace("/screens/Login")}
              >
                Login
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "500",
                  color: "#000",
                  marginRight: 30,
                  paddingBottom: 10,
                  borderBottomWidth: 2,
                  borderBottomColor: "#000",
                }}
              >
                Sign Up
              </Text>
            </View>
          </View>
        
        <View style={{ alignItems: "center"}}>
          <View style={{ width: "85%" }}>
            <TextInput
              style={{
                width: "100%",
                height: 45,
                borderRadius: 6,
                borderWidth: 1,
                borderColor: emailError ? "#ff4444" : "#ddd",
                paddingHorizontal: 10,
                marginTop: 10,
                backgroundColor: "#F9F9F9",
              }}
              placeholder="Email Id"
              value={email}
              onChangeText={handleEmailChange}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              editable={!isLoading}
            />
            {emailError && (
              <Text style={{ 
                color: "#ff4444", 
                fontSize: 12, 
                marginTop: 5,
                marginLeft: 5 
              }}>
                {emailError}
              </Text>
            )}
          </View>

          <TouchableOpacity
            style={{
              width: "85%",
              height: 45,
              backgroundColor: isLoading ? "#cccccc" : "#22c55e",
              borderRadius: 6,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 15,
              opacity: isLoading ? 0.7 : 1,
            }}
            onPress={handleSendOtp}
            disabled={isLoading}
          >
            <Text style={{ color: "#fffff", fontWeight: "bold", fontSize: 16 }}>
              {isLoading ? "Sending..." : "Send OTP"}
            </Text>
          </TouchableOpacity>

          <Text style={{ marginTop: 15, color: "#666" }}>Or continue with</Text>

          <View style={{ flexDirection: "row", marginTop: 10 }}>
            <TouchableOpacity
              style={{
                backgroundColor: "#F1F1F1",
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 6,
                marginHorizontal: 8,
              }}
            >
              <Text style={{ fontWeight: "500" }}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                backgroundColor: "#F1F1F1",
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 6,
                marginHorizontal: 8,
              }}
            >
              <Text style={{ fontWeight: "500" }}>Facebook</Text>
            </TouchableOpacity>
          </View>
        </View>
        </View>
      </ScrollView>
      
      <View style={{ alignItems: "center"}}>
        <Text
          style={{
            marginTop: 50,
            fontSize: 13,
            textAlign: "center",
            color: "#666",
            width: "90%",
            marginBottom: 2,
          }}
        >
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </SafeAreaView>
  );
}