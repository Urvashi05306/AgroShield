import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Logout() {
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
          className="bg-[#22c55e] rounded-xl py-4 mb-3"
          accessibilityLabel="Yes, Log Out"
          accessibilityRole="button"
        >
          <Text className="text-black text-center font-semibold text-lg">
            Yes, Log Out
          </Text>
        </TouchableOpacity>

        {/* Cancel Button */}
        <TouchableOpacity 
          className="bg-[#f1f5f9] rounded-xl py-4"
          accessibilityLabel="Cancel"
          accessibilityRole="button"
        >
          <Text className="text-black text-center font-semibold text-lg">
            Cancel
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

