import { ChevronRight, Mail } from 'lucide-react-native';
import React from 'react';
import { Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutApp() {
  const handleEmailPress = () => {
    Linking.openURL('mailto:support@agroshield.com');
  };

  return (
   <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
     <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
                  <Text 
                    className="text-gray-800 text-center"
                    style={{ fontSize: 18, fontWeight: '600' }}
                  >
                    About App
                  </Text>
                </View>

      <ScrollView className="flex-1">
        {/* App Info Section */}
        <View className="p-4" style={{ paddingBottom: 25 }}>
          <Text className="text-2xl font-bold text-[#2C3E50] mb-2">AgroShield Information</Text>
          <Text className="text-base text-gray-600 leading-6 mb-6">
            AgroShield is an innovative mobile application designed to assist farmers in drought-prone regions with intelligent crop recommendations. By leveraging IoT sensor data and advanced AI algorithms, AgroShield provides personalized insights to optimize crop selection and improve agricultural outcomes.
          </Text>

          {/* Key Features Section */}
          <Text className="text-lg font-semibold text-[#2C3E50] mb-3">Key Features</Text>
          <View className="mb-6">
            <Text className="text-base text-gray-600 leading-6 mb-2">• Personalized crop recommendations based on soil conditions, weather patterns, and historical data.</Text>
            <Text className="text-base text-gray-600 leading-6 mb-2">• Real-time monitoring of environmental factors through integrated IoT sensors.</Text>
            <Text className="text-base text-gray-600 leading-6 mb-2">• Pest and disease detection and management support.</Text>
            <Text className="text-base text-gray-600 leading-6">• User-friendly interface with intuitive navigation and data visualization.</Text>
          </View>

          {/* App Version */}
          <Text className="text-lg font-semibold text-[#2C3E50] mb-2">App Version</Text>
          <Text className="text-base text-gray-600 mb-6">Version 1.2.3</Text>

          {/* Development Team */}
          <Text className="text-lg font-semibold text-[#2C3E50] mb-2">Development Team</Text>
          <Text className="text-base text-gray-600 leading-6 mb-6">
            AgroShield is developed by a dedicated team of agricultural experts, data scientists, and software engineers committed to empowering farmers with cutting-edge technology.
          </Text>

          {/* Legal Section */}
          <Text className="text-lg font-semibold text-[#2C3E50] mb-3">Legal</Text>
          <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100">
            <Text className="text-base text-gray-600">Terms of Service</Text>
            <ChevronRight size={20} color="gray" />
          </TouchableOpacity>
          <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100">
            <Text className="text-base text-gray-600">Privacy Policy</Text>
            <ChevronRight size={20} color="gray" />
          </TouchableOpacity>

          {/* Contact Section */}
          <Text className="text-lg font-semibold text-[#2C3E50] mt-6 mb-3">Contact Us</Text>
          <TouchableOpacity 
            onPress={handleEmailPress}
            className="flex-row items-center mb-6"
          >
            <Mail size={20} color="#3498DB" />
            <Text className="text-base text-[#3498DB] ml-2">support@agroshield.com</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}