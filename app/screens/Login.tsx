import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useRouter } from 'expo-router';
import React, { useState } from "react";
import {
  Alert, Dimensions,
  Image,
  ScrollView,
  Text, TextInput, TouchableOpacity,
  View
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get('window');
const API_BASE = "http://localhost:5000"; 

type RootStackParamList = {
  Login: undefined;
  SignUp: undefined;
  OtpVerification: { email: string; isSignup: boolean };
};

type LoginNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Login"
>;

type Props = {
  navigation: LoginNavigationProp;
};

const validateEmail = (email: string): { isValid: boolean; message?: string } => {
  if (!email) {
    return { isValid: false, message: "Email is required" };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, message: "Please enter a valid email address" };
  }
  
  return { isValid: true };
};

const Login: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState<string>("");
  const [errors, setErrors] = useState<{ email?: string }>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();

  const validateForm = (): boolean => {
    const emailValidation = validateEmail(email);
    
    const newErrors: { email?: string } = {};
    
    if (!emailValidation.isValid) {
      newErrors.email = emailValidation.message;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
  
    if (errors.email) {
      setErrors({ ...errors, email: undefined });
    }
  };

  const handleSendOtp = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const res = await fetch(`${API_BASE}/login-send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      
      const data = await res.json();

      if (data.success) {
        router.push(`/screens/OtpVerification?email=${email}&isSignup=false`);
      } else {
        Alert.alert("❌ Error", data.message || "Failed to send OTP");
      }
    } catch (err) {
      Alert.alert("Network Error", "Something went wrong! Please check your connection.");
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
                  color: "#000",
                  marginRight: 30,
                  paddingBottom: 10,
                  borderBottomWidth: 2,
                  borderBottomColor: "#000",
                }}
              >
                Login
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "500",
                  color: "#888",
                  marginRight: 30,
                  paddingBottom: 10,
                }}
                onPress={() => router.replace("/screens/SignUp")}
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
                borderColor: errors.email ? "#ff4444" : "#ddd",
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
            {errors.email && (
              <Text style={{ 
                color: "#ff4444", 
                fontSize: 12, 
                marginTop: 5,
                marginLeft: 5 
              }}>
                {errors.email}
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
};

export default Login;