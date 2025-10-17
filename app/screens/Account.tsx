import { Bell, ChevronRight, Clock, CreditCard, Lock, User } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BASE_URL = 'http://localhost:5000';

interface UserProfile {
  id: number;
  name: string;
  email: string;
  profileImage: string;
  phone: string;
  location: string;
  farmSize: string;
  joinDate: string;
}

interface Subscription {
  plan: string;
  status: string;
  validUntil: string;
  price: string;
  features: string[];
}

interface Recommendation {
  id: number;
  crop: string;
  date: string;
  recommendation: string;
  status: string;
}

export default function AccountScreen() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch all account data
  const fetchAccountData = async () => {
    try {
      setLoading(true);
      
      const [profileResponse, subscriptionResponse] = await Promise.all([
        fetch(`${BASE_URL}/api/account/profile`),
        fetch(`${BASE_URL}/api/account/subscription`)
      ]);

      const profileData = await profileResponse.json();
      const subscriptionData = await subscriptionResponse.json();

      setUserProfile(profileData.userProfile);
      setSubscription(subscriptionData.subscription);
    } catch (error) {
      console.error('Error fetching account data:', error);
      Alert.alert('Error', 'Failed to load account data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchAccountData();
  };

  useEffect(() => {
    fetchAccountData();
  }, []);

  const handleEditProfile = async () => {
    try {
      // Navigate to edit profile screen in real app
      Alert.alert('Edit Profile', 'This will open edit profile screen');
      
      // Example update
      const response = await fetch(`${BASE_URL}/api/account/update-profile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Ramesh Kumar Updated',
          email: 'ramesh.updated@example.com'
        })
      });
      
      const data = await response.json();
      if (data.success) {
        setUserProfile(data.userProfile);
        Alert.alert('Success', data.message);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleChangePassword = async () => {
    try {
      Alert.alert('Change Password', 'This will open change password screen');
      
      const response = await fetch(`${BASE_URL}/api/account/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentPassword: 'currentpass',
          newPassword: 'newpass123'
        })
      });
      
      const data = await response.json();
      if (data.success) {
        Alert.alert('Success', data.message);
      } else {
        Alert.alert('Error', data.error);
      }
    } catch (error) {
      console.error('Error changing password:', error);
    }
  };

  const handleNotifications = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/account/notification-settings`);
      const data = await response.json();
      
      Alert.alert(
        'Notification Settings', 
        `Email: ${data.settings.emailNotifications ? 'On' : 'Off'}\nPush: ${data.settings.pushNotifications ? 'On' : 'Off'}`
      );
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const handleSubscriptionDetails = async () => {
    if (subscription) {
      Alert.alert(
        'Subscription Details',
        `Plan: ${subscription.plan}\nStatus: ${subscription.status}\nValid Until: ${subscription.validUntil}`
      );
    }
  };

  const handleRecommendationHistory = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/account/recommendation-history`);
      const data = await response.json();
      
      Alert.alert(
        'Recommendation History',
        `You have ${data.recommendations.length} recommendations`
      );
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 justify-center items-center">
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text className="mt-2 text-gray-600">Loading account...</Text>
      </SafeAreaView>
    );
  }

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

      <ScrollView 
        className="flex-1"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#3B82F6']}
            tintColor="#3B82F6"
          />
        }
      >
        {/* Profile Section */}
        <View className="px-4 py-6 bg-white">
          <View className="flex-row items-center">
            <Image
              source={{ uri: userProfile?.profileImage || 'https://placekitten.com/200/200' }}
              className="w-20 h-20 rounded-full bg-orange-100"
            />
            <View className="ml-4">
              <Text className="text-xl font-semibold text-gray-900">
                {userProfile?.name || 'Loading...'}
              </Text>
              <Text className="text-sm text-gray-500 mt-1">
                {userProfile?.email}
              </Text>
              <Text className="text-xs text-gray-400 mt-1">
                {userProfile?.location} • {userProfile?.farmSize}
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
            <TouchableOpacity 
              className="flex-row items-center px-4 py-4 border-b border-gray-100"
              onPress={handleEditProfile}
            >
              <View className="w-8 h-8 rounded-full bg-blue-50 items-center justify-center">
                <User size={18} color="#3B82F6" />
              </View>
              <Text className="flex-1 ml-3 text-base text-gray-900">Edit Profile</Text>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity 
              className="flex-row items-center px-4 py-4 border-b border-gray-100"
              onPress={handleChangePassword}
            >
              <View className="w-8 h-8 rounded-full bg-purple-50 items-center justify-center">
                <Lock size={18} color="#8B5CF6" />
              </View>
              <Text className="flex-1 ml-3 text-base text-gray-900">Change Password</Text>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity 
              className="flex-row items-center px-4 py-4 border-b border-gray-100"
              onPress={handleNotifications}
            >
              <View className="w-8 h-8 rounded-full bg-red-50 items-center justify-center">
                <Bell size={18} color="#EF4444" />
              </View>
              <Text className="flex-1 ml-3 text-base text-gray-900">Notifications</Text>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Subscription Section */}
        <View className="mt-4">
          <Text className="px-4 py-2 text-sm font-medium text-gray-500">
            Subscription
          </Text>
          
          <View className="bg-white">
            <TouchableOpacity 
              className="flex-row items-center px-4 py-4 border-b border-gray-100"
              onPress={handleSubscriptionDetails}
            >
              <View className="w-8 h-8 rounded-full bg-green-50 items-center justify-center">
                <CreditCard size={18} color="#10B981" />
              </View>
              <View className="flex-1 ml-3">
                <Text className="text-base text-gray-900">Subscription Details</Text>
                <Text className="text-sm text-gray-500 mt-1">
                  {subscription?.plan} • {subscription?.status}
                </Text>
              </View>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Activity Section */}
        <View className="mt-4 mb-6">
          <Text className="px-4 py-2 text-sm font-medium text-gray-500">
            Activity
          </Text>
          
          <View className="bg-white">
            <TouchableOpacity 
              className="flex-row items-center px-4 py-4 border-b border-gray-100"
              onPress={handleRecommendationHistory}
            >
              <View className="w-8 h-8 rounded-full bg-yellow-50 items-center justify-center">
                <Clock size={18} color="#F59E0B" />
              </View>
              <Text className="flex-1 ml-3 text-base text-gray-900">Recommendation History</Text>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}