import { useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Alert, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const API_BASE = "http://localhost:5000"; // Use the same backend endpoint

export default function Logout() {
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    setIsLoading(true);
    
    try {
      const res = await fetch(`${API_BASE}/logout`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          // Add authorization header if you're using tokens
          // "Authorization": `Bearer ${yourToken}`
        },
        // You can send user email or ID if needed
        // body: JSON.stringify({ userId: "user_id_here" }),
      });
      
      const data = await res.json();

      if (data.success) {
        // Clear any stored tokens or user data here
        // await AsyncStorage.removeItem('userToken');
        // await AsyncStorage.removeItem('userData');
        
        Alert.alert("✅ Success", data.message || "Logged out successfully");
        
        // Navigate to login screen or home screen
        router.replace('/screens/Login');
      } else {
        Alert.alert("❌ Error", data.message || "Failed to log out");
      }
    } catch (err) {
      console.error("Logout error:", err);
      Alert.alert("Network Error", "Something went wrong! Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    // Go back to previous screen
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header with back button */}
      <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
        <Text 
          className="text-gray-800 text-center"
          style={{ fontSize: 18, fontWeight: '600' }}
        >
          Logout
        </Text>
      </View>

      {/* Main Content */}
      <View className="px-4 pt-8">
        <Text className="text-lg text-[#2c3e50] font-medium text-center mb-8">
          Are you sure you want to log out?
        </Text>

        {/* Logout Button */}
        <TouchableOpacity 
          className="bg-[#22c55e] rounded-xl py-4 mb-3 flex-row justify-center items-center"
          accessibilityLabel="Yes, Log Out"
          accessibilityRole="button"
          onPress={handleLogout}
          disabled={isLoading}
          style={{ opacity: isLoading ? 0.7 : 1 }}
        >
          {isLoading ? (
            <ActivityIndicator color="#000" size="small" />
          ) : (
            <Text className="text-black text-center font-semibold text-lg">
              Yes, Log Out
            </Text>
          )}
        </TouchableOpacity>

        {/* Cancel Button */}
        <TouchableOpacity 
          className="bg-[#f1f5f9] rounded-xl py-4"
          accessibilityLabel="Cancel"
          accessibilityRole="button"
          onPress={handleCancel}
          disabled={isLoading}
        >
          <Text className="text-black text-center font-semibold text-lg">
            Cancel
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}