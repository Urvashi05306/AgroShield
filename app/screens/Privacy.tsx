import { Database, Lock, Share2, Shield, UserCog } from 'lucide-react-native';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Privacy() {
  return (
     <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
             <Text 
               className="text-gray-800 text-center"
               style={{ fontSize: 18, fontWeight: '600' }}
             >
               Privacy
             </Text>
           </View>

      <ScrollView className="flex-1">
        {/* Main Content */}
        <View className="p-4"  style={{ paddingBottom: 70 }} >
          {/* Introduction */}
          <View className="mb-6">
            <Text className="text-xl font-semibold text-[#2C3E50] mb-2">
              Our Commitment to Your Privacy
            </Text>
            <Text className="text-gray-600 leading-6">
              At AgriAssist, we understand the importance of your personal information. This Privacy Policy explains how we collect, use, and protect your data when you use our app. We are committed to safeguarding and ensuring your privacy rights are protected.
            </Text>
          </View>

          {/* Data Collection Section */}
          <View className="mb-6">
            <View className="flex-row items-center mb-2">
              <Database size={20} color="#3498DB" />
              <Text className="text-lg font-semibold text-[#2C3E50] ml-2">
                Data Collection
              </Text>
            </View>
            <Text className="text-gray-600 leading-6">
              We collect information you provide directly, such as your name, contact details, and farm location. We also gather data automatically, including app usage patterns and device information, to improve our services and enhance your experience.
            </Text>
          </View>

          {/* Data Usage Section */}
          <View className="mb-6">
            <View className="flex-row items-center mb-2">
              <UserCog size={20} color="#3498DB" />
              <Text className="text-lg font-semibold text-[#2C3E50] ml-2">
                Data Usage
              </Text>
            </View>
            <Text className="text-gray-600 leading-6">
              Your data is used to provide crop recommendations, send weather alerts, and other features. We may also use it for research and development to enhance our app's effectiveness and tailor it to your specific needs.
            </Text>
          </View>

          {/* Data Sharing Section */}
          <View className="mb-6">
            <View className="flex-row items-center mb-2">
              <Share2 size={20} color="#3498DB" />
              <Text className="text-lg font-semibold text-[#2C3E50] ml-2">
                Data Sharing
              </Text>
            </View>
            <Text className="text-gray-600 leading-6">
              We do not sell your personal information. We may share data with trusted partners who assist in delivering our services, such as mapping providers or research institutions, always under strict confidentiality agreements.
            </Text>
          </View>

          {/* Data Security Section */}
          <View className="mb-6">
            <View className="flex-row items-center mb-2">
              <Lock size={20} color="#3498DB" />
              <Text className="text-lg font-semibold text-[#2C3E50] ml-2">
                Data Security
              </Text>
            </View>
            <Text className="text-gray-600 leading-6">
              We employ industry-standard security measures to protect your data from unauthorized access, alteration, or disclosure. This includes encryption, access controls, and regular security audits.
            </Text>
          </View>

          {/* Your Rights Section */}
          <View className="mb-6">
            <View className="flex-row items-center mb-2">
              <Shield size={20} color="#3498DB" />
              <Text className="text-lg font-semibold text-[#2C3E50] ml-2">
                Your Rights
              </Text>
            </View>
            <Text className="text-gray-600 leading-6">
              You have the right to access, correct, or delete your personal information. You can also restrict certain data processing activities. Contact us at the address below to exercise these rights.
            </Text>
          </View>

          {/* Contact Section */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-[#2C3E50] mb-2">
              Contact Us
            </Text>
            <Text className="text-gray-600 leading-6">
              If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at: {'\n\n'}
              AgriAssist Data Team{'\n'}
              123 Green Valley Road{'\n'}
              Anytown, USA{'\n'}
              Email: privacy@agriassist.com
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}