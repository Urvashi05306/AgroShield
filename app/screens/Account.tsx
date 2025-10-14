import { Bell, ChevronRight, Clock, CreditCard, Lock, User } from 'lucide-react-native';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AccountScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
          <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
                <Text 
                  className="text-gray-800 text-center"
                  style={{ fontSize: 18, fontWeight: '600' }}
                >
                  My Account
                </Text>
              </View>      

      <ScrollView className="flex-1">
        {/* Profile Section */}
        <View className="px-4 py-6 bg-white">
          <View className="flex-row items-center">
            <Image
              source={{ uri: 'https://placekitten.com/200/200' }} // Using a placeholder image
              className="w-20 h-20 rounded-full bg-orange-100"
            />
            <View className="ml-4">
              <Text className="text-xl font-semibold text-gray-900">
                Ramesh Kumar
              </Text>
              <Text className="text-sm text-gray-500 mt-1">
                farmer1@example.com
              </Text>
            </View>
          </View>
        </View>

        {/* Settings Section */}
        <View className="mt-4">
          <Text className="px-4 py-2 text-sm font-medium text-gray-500">
            Account Settings
          </Text>
          
          <View className="bg-white">
            <TouchableOpacity className="flex-row items-center px-4 py-4 border-b border-gray-100">
              <View className="w-8 h-8 rounded-full bg-blue-50 items-center justify-center">
                <User size={18} color="#3B82F6" />
              </View>
              <Text className="flex-1 ml-3 text-base text-gray-900">Edit Profile</Text>
              <ChevronRight size={20} color="#9CA3AF" className="rotate-180" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center px-4 py-4 border-b border-gray-100">
              <View className="w-8 h-8 rounded-full bg-purple-50 items-center justify-center">
                <Lock size={18} color="#8B5CF6" />
              </View>
              <Text className="flex-1 ml-3 text-base text-gray-900">Change Password</Text>
              <ChevronRight size={20} color="#9CA3AF" className="rotate-180" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center px-4 py-4 border-b border-gray-100">
              <View className="w-8 h-8 rounded-full bg-red-50 items-center justify-center">
                <Bell size={18} color="#EF4444" />
              </View>
              <Text className="flex-1 ml-3 text-base text-gray-900">Notifications</Text>
              <ChevronRight size={20} color="#9CA3AF" className="rotate-180" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Subscription Section */}
        <View className="mt-4">
          <Text className="px-4 py-2 text-sm font-medium text-gray-500">
            Subscription
          </Text>
          
          <View className="bg-white">
            <TouchableOpacity className="flex-row items-center px-4 py-4 border-b border-gray-100">
              <View className="w-8 h-8 rounded-full bg-green-50 items-center justify-center">
                <CreditCard size={18} color="#10B981" />
              </View>
              <Text className="flex-1 ml-3 text-base text-gray-900">Subscription Details</Text>
              <ChevronRight size={20} color="#9CA3AF" className="rotate-180" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Activity Section */}
        <View className="mt-4 mb-6">
          <Text className="px-4 py-2 text-sm font-medium text-gray-500">
            Activity
          </Text>
          
          <View className="bg-white">
            <TouchableOpacity className="flex-row items-center px-4 py-4 border-b border-gray-100">
              <View className="w-8 h-8 rounded-full bg-yellow-50 items-center justify-center">
                <Clock size={18} color="#F59E0B" />
              </View>
              <Text className="flex-1 ml-3 text-base text-gray-900">Recommendation History</Text>
              <ChevronRight size={20} color="#9CA3AF" className="rotate-180" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}