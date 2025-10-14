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
  const router = useRouter();

  const handleSendOtp = async () => {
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
    }
  };

  return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
            <ScrollView 
              contentContainerStyle={{ 
                flexGrow: 1, 
                alignItems: "center",
                paddingBottom: 60 
              }}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Top Illustration */}
              <Image
                source={require("../../assets/images/farmer.png")}
                style={{
                  width: width - 40,
                  height: height * 0.5,
                  resizeMode: "contain",
                  marginTop: 15,
                }}
              />
      
              {/* Tabs */}
              <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 2 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "500",
                    color: "#888",
                    marginHorizontal: 15,
                    paddingBottom: 5,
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
                    marginHorizontal: 15,
                    paddingBottom: 5,
                    borderBottomWidth: 2,
                    borderBottomColor: "#000",

                  }}
                  
                >
                  Sign Up
                </Text>
              </View>
      
              {/* Email input */}
              <TextInput
                style={{
                  width: "85%",
                  height: 45,
                  borderRadius: 6,
                  borderWidth: 1,
                  borderColor: "#ddd",
                  paddingHorizontal: 10,
                  marginTop: 20,
                  backgroundColor: "#F9F9F9",
                }}
                placeholder="Email Id"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
      
              {/* Send OTP Button */}
              <TouchableOpacity
                style={{
                  width: "85%",
                  height: 45,
                  backgroundColor: "#22c55e",
                  borderRadius: 6,
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: 15,
                }}
                onPress={handleSendOtp}
              >
                <Text style={{ color: "#fffff", fontWeight: "bold", fontSize: 16 }}>
                  Send OTP
                </Text>
              </TouchableOpacity>
      
              {/* Divider */}
              <Text style={{ marginTop: 15, color: "#666" }}>Or continue with</Text>
      
              {/* Social Buttons */}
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
      
              {/* Forgot Password */}
              <Text style={{ marginTop: 15, color: "#666" }}>Forgot Password?</Text>
      
              
            </ScrollView>
            {/* Footer */}
            <View style={{ flexGrow: 1, 
                alignItems: "center", }}>
              <Text
                style={{
                  marginTop: 20,
                  fontSize: 13,
                  textAlign: "center",
                  color: "#666",
                  width: "90%",
                  marginBottom: 5,
                  
                }}
              >
                By continuing, you agree to our Terms of Service and Privacy Policy
              </Text>
              </View>
          </SafeAreaView>
  );
}
